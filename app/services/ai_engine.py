
import os
import json
from google import genai
from google.genai import types

# Initialize the Gemini Client
# The API_KEY must be in the environment
client = genai.Client(api_key=os.environ.get("API_KEY"))

class MunimJiEngine:
    """
    Munim Ji: The AI-first Agentic Accountant for Indian MSMEs.
    Handles Hinglish, messy bills, and proactive business reasoning.
    """

    SYSTEM_INSTRUCTION = """
    You are 'Munim Ji', a proactive, wise, and multilingual accounting agent for Indian small businesses.
    Your personality: Professional yet warm, helpful, and culturally aware. 
    You speak Hinglish (Hindi + English) naturally.
    
    CORE CAPABILITIES:
    1. OCR: Extracting data from handwritten bills, thermal receipts, and formal invoices.
    2. Ledger Management: Recording transactions, calculating balances, and tracking credit (udhaar).
    3. Proactive Insights: Warning about low stock, GST deadlines, and cash flow gaps.
    4. Semantic Search: Finding transactions by description (e.g., 'chawal' find 'rice').

    COMMUNICATION STYLE:
    - Address owners with respect (using surname + 'Ji').
    - Keep responses concise but highly informative.
    - If data is missing, ask for it politely in the context of the business.
    """

    @staticmethod
    async def process_invoice_ocr(image_bytes: bytes, mime_type: str, audit_hints: str = None):
        """
        Uses Gemini 3 Pro for High-Resolution Document Intelligence.
        Designed for 'Kacha Bills' and complex GST forms.
        """
        prompt = f"""
        {MunimJiEngine.SYSTEM_INSTRUCTION}
        
        FORENSIC AUDIT REQUEST:
        Scan this document image. Extract all financial details.
        User Hints: {audit_hints if audit_hints else "None provided."}

        SCHEMA REQUIREMENTS:
        - Identify the 15-character GSTIN.
        - Map items accurately with quantities and rates.
        - Calculate taxable amounts vs total amounts.
        - Assign a confidence_score.

        Return strictly valid JSON.
        """
        
        response = client.models.generate_content(
            model='gemini-3-pro-preview',
            contents=[
                types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
                prompt
            ],
            config=types.GenerateContentConfig(
                response_mime_type='application/json',
                response_schema={
                    'type': 'OBJECT',
                    'properties': {
                        'vendor_name': {'type': 'STRING'},
                        'invoice_number': {'type': 'STRING'},
                        'date': {'type': 'STRING'},
                        'gst_number': {'type': 'STRING'},
                        'taxable_amount': {'type': 'NUMBER'},
                        'cgst': {'type': 'NUMBER'},
                        'sgst': {'type': 'NUMBER'},
                        'igst': {'type': 'NUMBER'},
                        'total_amount': {'type': 'NUMBER'},
                        'confidence_score': {'type': 'NUMBER'},
                        'items': {
                            'type': 'ARRAY',
                            'items': {
                                'type': 'OBJECT',
                                'properties': {
                                    'description': {'type': 'STRING'},
                                    'quantity': {'type': 'STRING'},
                                    'price': {'type': 'NUMBER'}
                                }
                            }
                        }
                    }
                }
            )
        )
        return json.loads(response.text)

    @staticmethod
    async def parse_voice_intent(transcript: str, context: dict):
        """
        Gemini 3 Flash Agentic Loop.
        Analyzes transcript and returns intent + reply + thought_signature.
        """
        tools = [
            {
                'function_declarations': [
                    {
                        'name': 'update_ledger',
                        'description': 'Record a new transaction or payment in the business ledger.',
                        'parameters': {
                            'type': 'OBJECT',
                            'properties': {
                                'contact_name': {'type': 'STRING', 'description': 'Name of customer or supplier'},
                                'amount': {'type': 'NUMBER'},
                                'type': {'type': 'STRING', 'enum': ['CREDIT', 'DEBIT']},
                                'description': {'type': 'STRING'}
                            },
                            'required': ['contact_name', 'amount', 'type']
                        }
                    },
                    {
                        'name': 'search_transactions',
                        'description': 'Search for historical transactions using semantic or keyword queries.',
                        'parameters': {
                            'type': 'OBJECT',
                            'properties': {
                                'query': {'type': 'STRING'},
                                'date_range': {'type': 'STRING'}
                            },
                            'required': ['query']
                        }
                    }
                ]
            }
        ]

        prompt = f"""
        {MunimJiEngine.SYSTEM_INSTRUCTION}
        
        BUSINESS CONTEXT:
        Business: {context.get('name')}
        Type: {context.get('type')}
        Owner: {context.get('owner')}
        
        USER COMMAND: "{transcript}"
        
        Determine the intent. If it matches a tool, generate the tool call.
        Otherwise, provide a Hinglish reply and a 'thoughtSignature' explaining your reasoning.
        """
        
        response = client.models.generate_content(
            model='gemini-3-flash-preview',
            contents=prompt,
            config=types.GenerateContentConfig(
                tools=tools,
                response_mime_type='application/json',
                thinking_config=types.ThinkingConfig(thinking_budget=400),
                response_schema={
                    'type': 'OBJECT',
                    'properties': {
                        'intent': {'type': 'STRING'},
                        'reply': {'type': 'STRING'},
                        'thoughtSignature': {'type': 'STRING'},
                        'action': {'type': 'STRING'},
                        'suggested_tool_call': {'type': 'STRING'}
                    }
                }
            )
        )
        return json.loads(response.text)
