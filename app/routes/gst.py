
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import models, schemas, database, auth_utils

router = APIRouter(prefix="/gst", tags=["GST Module"])

@router.get("/summary", response_model=schemas.GSTSummaryResponse)
def get_gst_summary(current_user: models.User = Depends(auth_utils.get_current_user), db: Session = Depends(database.get_db)):
    biz = db.query(models.Business).filter(models.Business.owner_id == current_user.id).first()
    if not biz:
        return schemas.GSTSummaryResponse(month="N/A", year="N/A", total_sales=0, total_purchases=0, itc=0, gst_payable=0, filing_status="N/A")
    
    # Aggregation logic
    invoices = db.query(models.Invoice).filter(models.Invoice.business_id == biz.id).all()
    total_purchases = sum(inv.total_amount for inv in invoices)
    itc = sum(inv.cgst + inv.sgst + inv.igst for inv in invoices)
    
    # Dummy sales for simulation
    total_sales = 125000.0 
    gst_payable_from_sales = total_sales * 0.18
    gst_payable = max(0, gst_payable_from_sales - itc)
    
    return schemas.GSTSummaryResponse(
        month="October",
        year="2024",
        total_sales=total_sales,
        total_purchases=total_purchases,
        itc=itc,
        gst_payable=gst_payable,
        filing_status="pending"
    )
