import os
from datetime import datetime
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker

# We keep the database file in the project root
DATABASE_URL = "sqlite:///./legal_monitor.db"

# Create database engine
engine = create_engine(
    DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class AuditLog(Base):
    """
    SQLAlchemy model to store the audit trail of processed documents.
    """
    __tablename__ = "audit_log"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    document_name = Column(String, index=True)
    summary = Column(Text)
    risk_level = Column(String)
    suggested_actions = Column(Text)

def init_db():
    """Create all tables in the database"""
    Base.metadata.create_all(bind=engine)

def get_db():
    """Dependency to get the DB session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
