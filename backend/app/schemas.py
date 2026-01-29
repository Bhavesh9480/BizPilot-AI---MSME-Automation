
from pydantic import BaseModel, EmailStr
from typing import List, Optional, Any
from datetime import datetime

class UserBase(BaseModel):
    name: str
    email: EmailStr
    phone: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

class BusinessBase(BaseModel):
    business_name: str
    business_type: str
    industry: str
    address: str
    city: str
    state: str
    pin_code: str
    gst_number: Optional[str] = None
    pan_number: Optional[str] = None
    voice_enabled: Optional[bool] = True
    ocr_enabled: Optional[bool] = True

class BusinessCreate(BusinessBase):
    pass

class BusinessResponse(BusinessBase):
    id: int
    owner_id: int
    class Config:
        from_attributes = True

class InvoiceBase(BaseModel):
    vendor_name: str
    invoice_number: str
    date: str
    gst_number: Optional[str] = None
    taxable_amount: float
    cgst: float
    sgst: float
    igst: float
    total_amount: float
    items: List[Any]

class InvoiceResponse(InvoiceBase):
    id: int
    business_id: int
    confidence_score: Optional[float] = 1.0
    class Config:
        from_attributes = True

class GSTSummaryResponse(BaseModel):
    month: str
    year: str
    total_sales: float
    total_purchases: float
    itc: float
    gst_payable: float
    filing_status: str
    contributingInvoices: Optional[List[Any]] = []

class VoiceCommandRequest(BaseModel):
    transcript: str

class VoiceActionResponse(BaseModel):
    intent: str
    reply: str
    thoughtSignature: str
    params: Optional[dict] = None

class StatItem(BaseModel):
    label: str
    value: str
    change: Optional[str] = None
    isPositive: Optional[bool] = True

class ChartItem(BaseModel):
    name: str
    val: float

class WidgetItem(BaseModel):
    label: str
    value: str
    color: Optional[str] = "text-blue-400"

class Widget(BaseModel):
    title: str
    items: List[WidgetItem]

class DashboardResponse(BaseModel):
    stats: List[StatItem]
    chartData: List[ChartItem]
    widgets: List[Widget]
