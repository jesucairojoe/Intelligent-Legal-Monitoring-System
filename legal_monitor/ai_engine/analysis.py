import os
import json
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from .prompts import LegalAnalysisOutput, PROMPT_TEMPLATE

def hybrid_impact_analysis(text: str, llm_risk: str) -> str:
    """Combines keyword-based rules with LLM output for risk leveling."""
    text_lower = text.lower()
    
    # Priority 1: High risk keywords
    if any(keyword in text_lower for keyword in ["safety", "mandatory", "penalty", "violation"]):
        return "HIGH"
    
    # Priority 2: Medium risk keywords
    if any(keyword in text_lower for keyword in ["guideline", "recommendation", "advisory"]):
        if llm_risk.upper() != "HIGH":
            return "MEDIUM"
            
    # Priority 3: Fallback to LLM risk or low
    valid_risks = ["LOW", "MEDIUM", "HIGH"]
    llm_risk_upper = llm_risk.upper()
    if llm_risk_upper in valid_risks:
        return llm_risk_upper
        
    return "LOW"

def compliance_recommendation_engine(text: str, llm_actions: list) -> list:
    """Maps keywords to actions and appends them to LLM actions."""
    text_lower = text.lower()
    hybrid_actions = set(llm_actions)
    
    if "safety" in text_lower:
        hybrid_actions.add("Update SOP")
        hybrid_actions.add("Conduct training")
        
    if "tax" in text_lower or "finance" in text_lower:
        hybrid_actions.add("Update financial policies")
        
    if "labour" in text_lower or "employee" in text_lower:
        hybrid_actions.add("Update HR policies")
        
    return list(hybrid_actions)

def analyze_document(text: str) -> LegalAnalysisOutput:
    """Main analysis function that uses Google Gemini to analyze a legal document."""
    if "GOOGLE_API_KEY" not in os.environ:
        raise ValueError("GOOGLE_API_KEY environment variable is not set")
    
    # Use Gemini 1.5 Flash - fast and capable
    llm = ChatGoogleGenerativeAI(model="gemini-1.5-flash", temperature=0)
    
    # Add JSON output instruction to the prompt
    json_prompt = PROMPT_TEMPLATE + """
    
Return ONLY a valid JSON object with this exact structure (no markdown, no extra text):
{{
    "summary": "5-line summary here",
    "key_changes": ["change 1", "change 2"],
    "affected_sectors": ["sector 1", "sector 2"],
    "risk_level": "High or Medium or Low",
    "suggested_compliance_actions": ["action 1", "action 2"]
}}
"""
    
    prompt = PromptTemplate(template=json_prompt, input_variables=["document_text"])
    
    # Use JsonOutputParser to safely parse the LLM response
    parser = JsonOutputParser()
    chain = prompt | llm | parser
    
    raw_result = chain.invoke({"document_text": text})
    
    # Build pydantic model from parsed JSON
    result = LegalAnalysisOutput(
        summary=raw_result.get("summary", ""),
        key_changes=raw_result.get("key_changes", []),
        affected_sectors=raw_result.get("affected_sectors", []),
        risk_level=raw_result.get("risk_level", "LOW"),
        suggested_compliance_actions=raw_result.get("suggested_compliance_actions", [])
    )
    
    # Apply hybrid logic on top of LLM results
    final_risk = hybrid_impact_analysis(text, result.risk_level)
    final_actions = compliance_recommendation_engine(text, result.suggested_compliance_actions)
    
    result.risk_level = final_risk
    result.suggested_compliance_actions = list(final_actions)
    
    return result
