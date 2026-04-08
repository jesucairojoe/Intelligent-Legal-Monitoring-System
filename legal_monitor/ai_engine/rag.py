import os
import numpy as np
import faiss
import pickle
from sentence_transformers import SentenceTransformer

# Path to store the FAISS index and document metadata
FAISS_INDEX_PATH = "data/faiss_index/index.faiss"
METADATA_PATH = "data/faiss_index/metadata.pkl"

# Initialize local embedding model lazily to prevent blocking startup
_model = None
EMBEDDING_DIM = 384  # Dimension for all-MiniLM-L6-v2

def get_embedding(text: str) -> list:
    """Get embedding for a single piece of text using local SentenceTransformer."""
    global _model
    if _model is None:
        _model = SentenceTransformer('all-MiniLM-L6-v2')
    return _model.encode(text).tolist()

def index_document(text: str, document_name: str):
    """Chunks the text, creates embeddings, and adds them to local FAISS index."""
    os.makedirs("data/faiss_index", exist_ok=True)

    # Chunk the document (simple fixed-size chunking)
    chunk_size = 800
    overlap = 100
    chunks = []
    for i in range(0, len(text), chunk_size - overlap):
        chunk = text[i:i + chunk_size]
        if chunk.strip():
            chunks.append(chunk)

    # Load or create FAISS index and metadata store
    if os.path.exists(FAISS_INDEX_PATH) and os.path.exists(METADATA_PATH):
        index = faiss.read_index(FAISS_INDEX_PATH)
        with open(METADATA_PATH, "rb") as f:
            metadata = pickle.load(f)
    else:
        index = faiss.IndexFlatL2(EMBEDDING_DIM)
        metadata = []

    # Embed and add each chunk
    for chunk in chunks:
        embedding = get_embedding(chunk)
        vector = np.array([embedding], dtype="float32")
        index.add(vector)
        metadata.append({"content": chunk, "document_name": document_name})

    # Save index and metadata
    faiss.write_index(index, FAISS_INDEX_PATH)
    with open(METADATA_PATH, "wb") as f:
        pickle.dump(metadata, f)

def search_documents(query: str, k: int = 3) -> list:
    """Search the FAISS index for the most relevant chunks."""
    if not os.path.exists(FAISS_INDEX_PATH) or not os.path.exists(METADATA_PATH):
        return []

    index = faiss.read_index(FAISS_INDEX_PATH)
    with open(METADATA_PATH, "rb") as f:
        metadata = pickle.load(f)

    # Embed the query
    query_embedding = get_embedding(query)
    query_vector = np.array([query_embedding], dtype="float32")

    # Search
    distances, indices = index.search(query_vector, k)
    results = []
    for idx in indices[0]:
        if idx < len(metadata):
            results.append(metadata[idx])
    return results
