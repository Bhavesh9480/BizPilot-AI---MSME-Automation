
from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Float, DateTime, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    phone = Column(String)
    password_hash = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    businesses = relationship("Business", back_populates="owner")
    reasoning_logs = relationship("ReasoningLog", back_populates="user")

class Business(Base):
    __tablename__ = "businesses"
    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"))
    business_name = Column(String)
    business_type = Column(String) # Retail, Manufacturer, etc.
    industry = Column(String)
    address = Column(String)
    city = Column(String)
    state = Column(String)
    pin_code = Column(String)
    gst_number = Column(String)
    pan_number = Column(String)
    
    owner = relationship("User", back_populates="businesses")
    invoices = relationship("Invoice", back_populates="business")
    gst_records = relationship("GSTRecord", back_populates="business")
    settings = relationship("Settings", back_populates="business", uselist=False)
    contacts = relationship("Contact", back_populates="business")

class Contact(Base):
    __tablename__ = "contacts"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"))
    name = Column(String)
    phone = Column(String)
    balance = Column(Float, default=0.0)
    meta_info = Column(JSON) # Store embeddings or semantic metadata

    business = relationship("Business", back_populates="contacts")

class Invoice(Base):
    __tablename__ = "invoices"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"))
    vendor_name = Column(String)
    invoice_number = Column(String)
    date = Column(String)
    gst_number = Column(String)
    taxable_amount = Column(Float)
    cgst = Column(Float)
    sgst = Column(Float)
    igst = Column(Float)
    total_amount = Column(Float)
    items = Column(JSON) # Array of items extracted via OCR
    confidence_score = Column(Float, default=1.0)
    thought_log_id = Column(Integer, ForeignKey("reasoning_logs.id"), nullable=True)
    
    business = relationship("Business", back_populates="invoices")

class GSTRecord(Base):
    __tablename__ = "gst_records"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"))
    month = Column(String)
    year = Column(String)
    total_sales = Column(Float)
    total_purchases = Column(Float)
    itc = Column(Float)
    gst_payable = Column(Float)
    filing_status = Column(String, default="pending") # pending, filed
    
    business = relationship("Business", back_populates="gst_records")

class ReasoningLog(Base):
    __tablename__ = "reasoning_logs"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    intent = Column(String)
    thought_signature = Column(String)
    raw_transcript = Column(String)
    
    user = relationship("User", back_populates="reasoning_logs")

class Settings(Base):
    __tablename__ = "settings"
    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, ForeignKey("businesses.id"))
    voice_enabled = Column(Boolean, default=True)
    ocr_enabled = Column(Boolean, default=True)
    theme = Column(String, default="light")
    language = Column(String, default="English")
    notifications_enabled = Column(Boolean, default=True)
    
    business = relationship("Business", back_populates="settings")
