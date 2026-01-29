
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, database, auth_utils, schemas
from ..services.ai_engine import MunimJiEngine

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("/{business_type}", response_model=schemas.DashboardResponse)
def get_dashboard_data(business_type: str, current_user: models.User = Depends(auth_utils.get_current_user), db: Session = Depends(database.get_db)):
    biz = db.query(models.Business).filter(models.Business.owner_id == current_user.id).first()
    
    stats = []
    chart_data = []
    widgets = []

    if biz:
        invoices = db.query(models.Invoice).filter(models.Invoice.business_id == biz.id).all()
        
        # 1. Base Stats Calculation (Common)
        total_spend = sum(inv.total_amount for inv in invoices)
        total_itc = sum(inv.cgst + inv.sgst + inv.igst for inv in invoices)
        avg_inv_value = total_spend / len(invoices) if invoices else 0
        
        stats = [
            schemas.StatItem(label="Total Purchases", value=f"₹{total_spend:,.0f}", change=f"{len(invoices)} invoices", isPositive=True),
            schemas.StatItem(label="Input Tax Credit", value=f"₹{total_itc:,.0f}", change="Available", isPositive=True),
        ]

        # 2. Industry Specific Stats & Widgets
        if "Manufacturer" in business_type:
            stats.append(schemas.StatItem(label="Raw Material Stock", value="Sync Needed", change="Check Inventory", isPositive=False))
            stats.append(schemas.StatItem(label="Production Efficiency", value="--%", change="Connect Sensors", isPositive=False))
            
            widgets.append(schemas.Widget(title="Machine Status", items=[
                schemas.WidgetItem(label="CNC Unit 1", value="Not Connected", color="text-gray-400"),
                schemas.WidgetItem(label="Assembly Line", value="Not Connected", color="text-gray-400")
            ]))

        elif "Retail" in business_type:
            stats.append(schemas.StatItem(label="Low Stock Items", value="0", change="Auto-Scan Active", isPositive=True))
            stats.append(schemas.StatItem(label="Avg Ticket Size", value=f"₹{avg_inv_value:,.0f}", change="From Purchases", isPositive=True))
            
            widgets.append(schemas.Widget(title="Low Stock Alerts", items=[
                schemas.WidgetItem(label="No alerts", value="Stock Healthy", color="text-green-400")
            ]))

        elif "Distributor" in business_type:
            stats.append(schemas.StatItem(label="Active Routes", value="0", change="Connect GPS", isPositive=False))
            stats.append(schemas.StatItem(label="Pending Dispatches", value="0", change="Queue Empty", isPositive=True))
            
            widgets.append(schemas.Widget(title="Active Routes", items=[
                schemas.WidgetItem(label="Route A", value="Inactive", color="text-gray-400")
            ]))

        elif "Service" in business_type:
            stats.append(schemas.StatItem(label="Active Bookings", value="0", change="Check Calendar", isPositive=True))
            stats.append(schemas.StatItem(label="Client Satisfaction", value="--", change="No Reviews", isPositive=False))
             
            widgets.append(schemas.Widget(title="Today's Timeline", items=[
                schemas.WidgetItem(label="No bookings", value="Free Slot", color="text-gray-400")
            ]))

        elif "Restaurant" in business_type:
            stats.append(schemas.StatItem(label="Kitchen Load", value="Idle", change="0 Orders", isPositive=True))
            stats.append(schemas.StatItem(label="Table Occupancy", value="0%", change="Open", isPositive=True))
             
            widgets.append(schemas.Widget(title="Ingredient Alerts", items=[
                schemas.WidgetItem(label="Pantry", value="Stock OK", color="text-green-400")
            ]))

        elif "Freelancer" in business_type:
             stats.append(schemas.StatItem(label="Pending Milestones", value="0", change="All Clear", isPositive=True))
             stats.append(schemas.StatItem(label="Next Deadline", value="None", change=" Relax", isPositive=True))

             widgets.append(schemas.Widget(title="Critical Tasks", items=[
                schemas.WidgetItem(label="Inbox", value="Empty", color="text-gray-400")
            ]))
        
        else:
            stats.append(schemas.StatItem(label="System Status", value="Active", change="Online", isPositive=True))
            stats.append(schemas.StatItem(label="Pending Tasks", value="0", change="Clear", isPositive=True))


        # 3. Chart Data (Simulation from real invoices)
        for idx, inv in enumerate(invoices[-7:]): 
            chart_data.append(schemas.ChartItem(name=f"Inv {idx+1}", val=inv.total_amount))
        
        if not chart_data:
             chart_data = [schemas.ChartItem(name="No Data", val=0)]

        # 4. Common Widgets (Top Vendors from Invoices)
        vendor_counts = {}
        for inv in invoices:
            vendor_counts[inv.vendor_name] = vendor_counts.get(inv.vendor_name, 0) + inv.total_amount
        
        top_vendors = sorted(vendor_counts.items(), key=lambda x: x[1], reverse=True)[:3]
        vendor_widget_items = [
            schemas.WidgetItem(label=v[0], value=f"₹{v[1]:,.0f}", color="text-blue-400") 
            for v in top_vendors
        ]
        
        if vendor_widget_items:
            widgets.append(schemas.Widget(title="Top Vendors", items=vendor_widget_items))
        else:
             widgets.append(schemas.Widget(title="Top Vendors", items=[schemas.WidgetItem(label="No Data", value="-", color="text-gray-400")]))

        # 5. Dynamic Activity Widget (from Reasoning Logs)
        recent_logs = db.query(models.ReasoningLog).filter(models.ReasoningLog.user_id == current_user.id).order_by(models.ReasoningLog.timestamp.desc()).limit(3).all()
        activity_items = []
        for log in recent_logs:
             activity_items.append(schemas.WidgetItem(label=log.intent or "System Action", value="Completed", color="text-blue-400"))
        
        if not activity_items:
             activity_items.append(schemas.WidgetItem(label="System Ready", value="Idle", color="text-gray-400"))
             
        widgets.append(schemas.Widget(title="Recent AI Activity", items=activity_items))

    else:
        # Fallback for no business found (rare if onboarded)
        stats = [
            schemas.StatItem(label="Total Purchases", value="₹0", change="No Data", isPositive=True),
            schemas.StatItem(label="Input Tax Credit", value="₹0", change="No Data", isPositive=True),
            schemas.StatItem(label="Avg Invoice Value", value="₹0", change="No Data", isPositive=True),
            schemas.StatItem(label="System Status", value="Waiting", change="Setup Required", isPositive=False),
        ]
        chart_data = [schemas.ChartItem(name="No Data", val=0)]
        widgets = [
            schemas.Widget(title="Top Vendors", items=[schemas.WidgetItem(label="No Data", value="-", color="text-gray-400")]),
            schemas.Widget(title="Recent AI Activity", items=[schemas.WidgetItem(label="No Data", value="-", color="text-gray-400")])
        ]
    
    return schemas.DashboardResponse(stats=stats, chartData=chart_data, widgets=widgets)

@router.post("/voice/command", response_model=schemas.VoiceActionResponse)
async def handle_voice_command(
    command: schemas.VoiceCommandRequest,
    current_user: models.User = Depends(auth_utils.get_current_user),
    db: Session = Depends(database.get_db)
):
    biz = db.query(models.Business).filter(models.Business.owner_id == current_user.id).first()
    context = {
        "name": biz.business_name if biz else "MSME Owner", 
        "type": biz.business_type if biz else "Retail",
        "owner": current_user.name
    }
    
    # 1. Parse intent with Munim Ji Engine
    result = await MunimJiEngine.parse_voice_intent(command.transcript, context)
    
    # 2. Persist the Reasoning Log (Thought Signature)
    new_log = models.ReasoningLog(
        user_id=current_user.id,
        intent=result.get("intent", "UNKNOWN"),
        thought_signature=result.get("thoughtSignature", "System verification in progress."),
        raw_transcript=command.transcript
    )
    db.add(new_log)
    db.commit()
    db.refresh(new_log)
    
    # 3. Return augmented response for UI
    return schemas.VoiceActionResponse(
        intent=result.get("intent", "UNKNOWN"),
        reply=result.get("reply", "Samajh nahi aaya, kripya firse kahein."),
        thoughtSignature=result.get("thoughtSignature", "System verification in progress."),
        params=result.get("params", {})
    )
