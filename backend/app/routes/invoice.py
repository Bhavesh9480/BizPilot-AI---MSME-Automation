
from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.orm import Session
from .. import models, schemas, database, auth_utils
from ..services.ai_engine import MunimJiEngine
from typing import Optional
import random
import string

router = APIRouter(prefix="/invoice", tags=["Invoice AI"])

@router.post("/upload", response_model=schemas.InvoiceResponse)
async def upload_invoice(
    file: UploadFile = File(...), 
    audit_hints: Optional[str] = Form(None),
    current_user: models.User = Depends(auth_utils.get_current_user), 
    db: Session = Depends(database.get_db)
):
    # 1. Check business exists
    biz = db.query(models.Business).filter(models.Business.owner_id == current_user.id).first()
    if not biz:
        raise HTTPException(status_code=404, detail="Onboard your business first")
    
    # 2. Process with Gemini 3 Pro OCR
    contents = await file.read()
    try:
        data = await MunimJiEngine.process_invoice_ocr(contents, file.content_type, audit_hints)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Processing failed: {str(e)}")
    
    # 3. Create a Reasoning Log for the OCR audit trail
    confidence = data.get('confidence_score', 1.0)
    reasoning_log = models.ReasoningLog(
        user_id=current_user.id,
        intent="OCR_INVOICE_PROCESSING",
        thought_signature=f"Extraction confidence at {confidence*100}%. Audit hints: {audit_hints}",
        raw_transcript="[Binary File Content Processed]"
    )
    db.add(reasoning_log)
    db.commit()
    db.refresh(reasoning_log)

    # 4. Save to DB
    new_invoice = models.Invoice(
        business_id=biz.id,
        vendor_name=data.get("vendor_name") or data.get("vendorName") or "Unknown Vendor",
        invoice_number=data.get("invoice_number") or data.get("invoiceNumber") or f"INV-{''.join(random.choices(string.ascii_uppercase + string.digits, k=6))}",
        date=data.get("date") or "2026-01-01",
        gst_number=data.get("gst_number") or data.get("gstNumber"),
        taxable_amount=float(data.get("taxable_amount") or data.get("taxableAmount", 0.0)),
        cgst=float(data.get("cgst", 0.0)),
        sgst=float(data.get("sgst", 0.0)),
        igst=float(data.get("igst", 0.0)),
        total_amount=float(data.get("total_amount") or data.get("totalAmount", 0.0)),
        items=data.get("items", []),
        confidence_score=confidence,
        thought_log_id=reasoning_log.id
    )
    db.add(new_invoice)
    db.commit()
    db.refresh(new_invoice)
    
    return new_invoice

@router.get("/list", response_model=list[schemas.InvoiceResponse])
def list_invoices(current_user: models.User = Depends(auth_utils.get_current_user), db: Session = Depends(database.get_db)):
    biz = db.query(models.Business).filter(models.Business.owner_id == current_user.id).first()
    if not biz:
        return []
    return db.query(models.Invoice).filter(models.Invoice.business_id == biz.id).all()
