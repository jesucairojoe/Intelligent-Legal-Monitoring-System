import streamlit as st
import requests
import pandas as pd
import json

API_URL = "http://localhost:8000"

st.set_page_config(page_title="Intelligent Legal Monitor", page_icon="⚖️", layout="wide")

st.title("⚖️ Intelligent Legal Monitoring System")

tab1, tab2, tab3 = st.tabs(["📄 Upload & Analyze", "🔍 Search via RAG", "📜 Audit Log Viewer"])

def display_risk(risk_level):
    if risk_level == "HIGH":
        st.error(f"Risk Level: {risk_level}", icon="🚨")
    elif risk_level == "MEDIUM":
        st.warning(f"Risk Level: {risk_level}", icon="⚠️")
    else:
        st.success(f"Risk Level: {risk_level}", icon="✅")

with tab1:
    st.header("Upload Document")
    uploaded_file = st.file_uploader("Choose a PDF or Text file", type=["pdf", "txt"])
    
    if st.button("Analyze Document") and uploaded_file is not None:
        with st.spinner("Analyzing document using AI..."):
            files = {"file": (uploaded_file.name, uploaded_file.getvalue(), uploaded_file.type)}
            try:
                response = requests.post(f"{API_URL}/upload", files=files)
                if response.status_code == 200:
                    data = response.json()
                    analysis = data["analysis"]
                    
                    st.toast('Analysis complete!', icon='✅')
                    
                    col1, col2 = st.columns([2, 1])
                    
                    with col1:
                        st.subheader("Summary")
                        st.write(analysis["summary"])
                        
                        st.subheader("Key Changes")
                        for change in analysis["key_changes"]:
                            st.write(f"- {change}")
                            
                        st.subheader("Affected Sectors")
                        st.write(", ".join(analysis["affected_sectors"]))
                        
                    with col2:
                        display_risk(analysis["risk_level"])
                        
                        st.subheader("Suggested Compliance Actions")
                        for action in analysis["suggested_compliance_actions"]:
                            st.write(f"- {action}")
                else:
                    st.error(f"Error: {response.text}")
            except Exception as e:
                st.error(f"Failed to connect to backend: {e}")

with tab2:
    st.header("Search Knowledge Base")
    query = st.text_input("Ask a question about your uploaded documents")
    if st.button("Search") and query:
        with st.spinner("Searching..."):
            try:
                response = requests.post(f"{API_URL}/search", json={"query": query})
                if response.status_code == 200:
                    results = response.json()["results"]
                    if results:
                        for idx, res in enumerate(results):
                            with st.expander(f"Result {idx+1} (Source: {res['metadata'].get('document_name', 'Unknown')})"):
                                st.write(res["content"])
                    else:
                        st.info("No relevant documents found.")
                else:
                    st.error(f"Error: {response.text}")
            except Exception as e:
                st.error(f"Failed to connect to backend: {e}")

with tab3:
    st.header("Audit Log Viewer")
    st.write("Click below to fetch the latest audit logs from the database.")
    if st.button("Refresh Logs"):
        try:
            response = requests.get(f"{API_URL}/audit")
            if response.status_code == 200:
                logs = response.json()
                if logs:
                    df = pd.DataFrame(logs)
                    
                    # Clean up for display
                    if "suggested_actions" in df.columns:
                        df["actions"] = df["suggested_actions"].apply(lambda x: ", ".join(x) if isinstance(x, list) else x)
                        df = df[["timestamp", "document_name", "risk_level", "actions", "summary"]]
                    
                    st.dataframe(df, use_container_width=True)
                else:
                    st.info("No logs found.")
            else:
                st.error(f"Error: {response.text}")
        except Exception as e:
            st.error(f"Failed to connect to backend: {e}")
