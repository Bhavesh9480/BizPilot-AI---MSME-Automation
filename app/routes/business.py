
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, schemas, database, auth_utils
from ..services.ai_engine import MunimJiEngine

router = APIRouter(prefix="/business", tags=["Business"])

@router.post("/onboard", response_model=schemas.BusinessResponse)
def onboard(business: schemas.BusinessCreate, current_user: models.User = Depends(auth_utils.get_current_user), db: Session = Depends(database.get_db)):
    # Check if business already exists for user
    existing = db.query(models.Business).filter(models.Business.owner_id == current_user.id).first()
    if existing:
        return existing

    # Extract settings fields from the request
    biz_data = business.dict(exclude={"voice_enabled", "ocr_enabled"})
    
    new_biz = models.Business(
        owner_id=current_user.id,
        **biz_data
    )
    db.add(new_biz)
    db.commit()
    db.refresh(new_biz)
    
    # Create default settings with user preferences
    settings = models.Settings(
        business_id=new_biz.id,
        voice_enabled=business.voice_enabled,
        ocr_enabled=business.ocr_enabled
    )
    db.add(settings)
    db.commit()
    
    return new_biz

@router.get("/me", response_model=schemas.BusinessResponse)
def get_my_business(current_user: models.User = Depends(auth_utils.get_current_user), db: Session = Depends(database.get_db)):
    biz = db.query(models.Business).filter(models.Business.owner_id == current_user.id).first()
    if not biz:
        raise HTTPException(status_code=404, detail="Business not found")
    return biz

@router.get("/greeting")
async def get_greeting(current_user: models.User = Depends(auth_utils.get_current_user), db: Session = Depends(database.get_db)):
    biz = db.query(models.Business).filter(models.Business.owner_id == current_user.id).first()
    if not biz:
        return {"greeting": f"Welcome back, {current_user.name}!"}
    
    # Aggregate some stats for the AI to mention
    invoices = db.query(models.Invoice).filter(models.Invoice.business_id == biz.id).all()
    total_spend = sum(inv.total_amount for inv in invoices)
    
    stats_text = f"Total purchase volume recorded is ₹{total_spend}. {len(invoices)} bills processed via AI."
    
    greeting = await MunimJiEngine.generate_greeting({
        "owner": current_user.name,
        "name": biz.business_name,
        "type": biz.business_type,
        "stats": stats_text
    })
    
    return {"greeting": greeting}
