# Intelligent Legal Monitoring System

A task-oriented AI agent MVP that monitors legal updates, analyzes organizational impact, suggests compliance actions, and maintains an audit trail.

## Features
*   **Document Upload API**: Upload PDF or text legal documents (FastAPI).
*   **AI Analysis**: Uses OpenAI to extract key changes, effective dates, sectors, and summary.
*   **RAG System**: Stores document embeddings using FAISS for semantic search.
*   **Impact Analysis & Compliance Engine**: Hybrid approach using LLMs and keyword-based rules to assign risk levels (HIGH/MEDIUM/LOW) and compliance actions.
*   **Audit Trail**: SQLite database storing full logs of uploaded documents and analysis.
*   **Frontend Dashboard**: Streamlit app for file upload, analysis viewing, and search.

## Setup Instructions

1.  **Clone the repository / navigate to folder**:
    ```bash
    cd legal_monitor
    ```

2.  **Create a Virtual Environment** (optional but recommended):
    ```bash
    python -m venv venv
    # Windows
    venv\Scripts\activate
    # Linux/Mac
    source venv/bin/activate
    ```

3.  **Install Dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

4.  **Set Environment Variables**:
    Create a `.env` file in the root directory (`legal_monitor/`) and add your OpenAI API Key:
    ```
    OPENAI_API_KEY=your_openai_api_key_here
    ```

## Running the Application

You will need two separate terminal windows.

**Terminal 1: Run the FastAPI Backend**
```bash
cd legal_monitor
uvicorn backend.main:app --reload --port 8000
```
*The API will be available at http://localhost:8000, and interactive docs at http://localhost:8000/docs.*

**Terminal 2: Run the Streamlit Frontend**
```bash
cd legal_monitor
streamlit run frontend/app.py
```
*The UI will open in your browser automatically (usually http://localhost:8501).*

## How to Test
1. Make sure both servers are running.
2. Open the Streamlit Dashboard.
3. Use the **"Upload Document"** tab to upload the provided `sample_document.txt` (or any other PDF/TXT).
4. Review the extracted summary, risk level, and suggested compliance actions.
5. Navigate to the **"Audit Log Viewer"** tab to see the history of analyses.
6. Navigate to the **"Search via RAG"** tab to ask specific questions about the uploaded documents.
