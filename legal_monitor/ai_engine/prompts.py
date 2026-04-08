from pydantic import BaseModel, Field
from typing import List

class LegalAnalysisOutput(BaseModel):
    """Pydantic model representing the expected structured output from the LLM."""
    summary: str = Field(description="Summary (5 lines) of the document")
    key_changes: List[str] = Field(description="Key legal changes")
    affected_sectors: List[str] = Field(description="Affected sectors")
    risk_level: str = Field(description="Risk level (Low/Medium/High)")
    suggested_compliance_actions: List[str] = Field(description="Suggested compliance actions")

# Base prompt template as requested
PROMPT_TEMPLATE = """
Analyze the following legal document and extract:
1. Summary (5 lines)
2. Key legal changes
3. Affected sectors
4. Risk level (Low/Medium/High)
5. Suggested compliance actions

Keep output structured and concise.

Document:
{document_text}
"""
