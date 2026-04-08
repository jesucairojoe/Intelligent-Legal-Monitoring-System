import os
import sys
import json
from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
import PyPDF2
from typing import List
from dotenv import load_dotenv

# Allow running from project root OR from backend/ folder
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

# Set working directory to project root so relative paths (data/, db) work correctly
os.chdir(PROJECT_ROOT)

load_dotenv(os.path.join(PROJECT_ROOT, ".env"))

from database.db import AuditLog, init_db, get_db
from ai_engine.analysis import analyze_document
from ai_engine.rag import index_document, search_documents


app = FastAPI(title="Intelligent Legal Monitoring System API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()

@app.post("/upload")
async def upload_document(file: UploadFile = File(...), db: Session = Depends(get_db)):
    try:
        # 1. Extract text
        if file.filename.endswith(".pdf"):
            pdf_reader = PyPDF2.PdfReader(file.file)
            text = ""
            for page in pdf_reader.pages:
                text += page.extract_text() + "\n"
        else:
            text = (await file.read()).decode("utf-8")
            
        if not text.strip():
            raise HTTPException(status_code=400, detail="Document contains no readable text.")

        # 2. RAG System: Index document
        index_document(text, file.filename)
        
        # 3. AI Analysis
        analysis_result = analyze_document(text)
        
        # 4. Simulated Notification System (Console output)
        print(f"\n" + "="*40)
        print(f"🔔 ALERT: Legal Update Processed")
        print(f"Document: {file.filename}")
        print(f"Risk Level: {analysis_result.risk_level}")
        print(f"Actions Needed: {', '.join(analysis_result.suggested_compliance_actions)}")
        print(f"="*40 + "\n")
        
        # 5. Audit Trail
        audit_entry = AuditLog(
            document_name=file.filename,
            summary=analysis_result.summary,
            risk_level=analysis_result.risk_level,
            suggested_actions=json.dumps(analysis_result.suggested_compliance_actions)
        )
        db.add(audit_entry)
        db.commit()
        db.refresh(audit_entry)
        
        return {
            "status": "success",
            "document": file.filename,
            "analysis": analysis_result.model_dump()
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class SearchQuery(BaseModel):
    query: str

@app.post("/search")
async def search(query_data: SearchQuery):
    try:
        results = search_documents(query_data.query)
        return {"results": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/audit")
async def get_audit_trail(db: Session = Depends(get_db)):
    logs = db.query(AuditLog).order_by(AuditLog.timestamp.desc()).all()
    out = []
    for log in logs:
        out.append({
            "id": log.id,
            "timestamp": log.timestamp,
            "document_name": log.document_name,
            "summary": log.summary,
            "risk_level": log.risk_level,
            "suggested_actions": json.loads(log.suggested_actions) if log.suggested_actions else []
        })
    return out
