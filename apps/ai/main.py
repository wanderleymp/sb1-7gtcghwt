import os
import json
import asyncio
from datetime import datetime
from typing import AsyncGenerator, Dict, Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from dotenv import load_dotenv

from database import get_db_session, create_tables
from models import EmbeddingModel
from services.chat_service import ChatService
from services.embedding_service import EmbeddingService

# Carrega variáveis de ambiente
load_dotenv()

app = FastAPI(
    title="OneMage AI Service",
    description="Serviço de IA do OneMage com suporte a chat, embeddings e análise",
    version="1.0.0"
)

# Configuração CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Instâncias dos serviços
chat_service = ChatService()
embedding_service = EmbeddingService()

# Modelos Pydantic
class ChatRequest(BaseModel):
    message: str
    conversation_id: str = None
    stream: bool = True

class EmbeddingRequest(BaseModel):
    text: str
    tenant_id: str = None

class HealthResponse(BaseModel):
    status: str
    timestamp: str
    service: str
    version: str

@app.on_event("startup")
async def startup_event():
    """Inicialização do serviço"""
    await create_tables()
    print("🤖 AI Service FastAPI rodando em http://localhost:8000")
    print("📚 Documentação disponível em http://localhost:8000/docs")

@app.get("/health-ai", response_model=HealthResponse)
async def health_check():
    """Health check do serviço de IA"""
    return HealthResponse(
        status="AI OK",
        timestamp=datetime.utcnow().isoformat(),
        service="onemage-ai",
        version="1.0.0"
    )

@app.post("/chat/stream")
async def chat_stream(request: ChatRequest):
    """Endpoint de chat com streaming"""
    try:
        if request.stream:
            async def generate_response():
                async for chunk in chat_service.stream_chat(
                    message=request.message,
                    conversation_id=request.conversation_id
                ):
                    yield f"data: {json.dumps(chunk)}\n\n"
                yield f"data: {json.dumps({'type': 'done'})}\n\n"
            
            return StreamingResponse(
                generate_response(),
                media_type="text/plain",
                headers={"Cache-Control": "no-cache", "Connection": "keep-alive"}
            )
        else:
            response = await chat_service.single_chat(
                message=request.message,
                conversation_id=request.conversation_id
            )
            return {"response": response}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/embeddings")
async def create_embedding(request: EmbeddingRequest):
    """Cria embedding para um texto"""
    try:
        result = await embedding_service.create_embedding(
            text=request.text,
            tenant_id=request.tenant_id
        )
        return {"embedding_id": result.id, "status": "created"}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/embeddings/search")
async def search_embeddings(
    query: str,
    tenant_id: str = None,
    limit: int = 10
):
    """Busca por embeddings similares"""
    try:
        results = await embedding_service.search_similar(
            query=query,
            tenant_id=tenant_id,
            limit=limit
        )
        return {"results": results, "count": len(results)}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/models/status")
async def models_status():
    """Status dos modelos carregados"""
    return {
        "chat_model": "disponível",
        "embedding_model": "disponível", 
        "models_loaded": ["gpt-simulation", "sentence-transformers"],
        "gpu_available": False,
        "memory_usage": "245MB",
        "status": "ready"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)