1. Core features-----------##

- Secure user authentication.
- Upload and manage PDF documents. Multer
- Extract and process PDF content.
- Store document embeddings in Pinecone.
- Ask questions using RAG.
- Receive answers from Groq LLM.
- Save and revisit chat history.


2. Technology stack-----------##

Frontend :
- react + javascript
- react hook form

Backend :
- node + express
- mongoDB
- Multer

GenAi :
Groq Api
Cohere Embeddings
Pinecone
Langchain




3. Understand the complete application flow------------------##

Part A — Authentication

Register
login
refresh token
get me
logout
---------


Part B — PDF Ingestion

User uploads PDF
Multer → PDF Text Extraction
Text Chunking
Cohere → Embeddings
------------------


Part C — RAG Retrieval and Generation

User asks a question
Cohere → Question Embedding
Pinecone → Similarity Search
Retrieve Relevant PDF Chunks
Question + Retrieved Context → Groq
AI Answer → React Chat UI