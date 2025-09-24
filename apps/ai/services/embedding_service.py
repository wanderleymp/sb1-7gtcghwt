import numpy as np
from typing import List, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import text
from database import AsyncSessionLocal
from models import EmbeddingModel

class EmbeddingService:
    """Serviço para criação e busca de embeddings"""
    
    def __init__(self):
        # Em produção, aqui carregaria modelo real como sentence-transformers
        self.embedding_dim = 384
    
    def _create_mock_embedding(self, text: str) -> List[float]:
        """Cria embedding simulado (em produção usar modelo real)"""
        # Simulação: cria vetor baseado no hash do texto
        np.random.seed(hash(text) % 2147483647)
        embedding = np.random.rand(self.embedding_dim).tolist()
        
        # Normaliza o vetor
        norm = np.linalg.norm(embedding)
        return [x / norm for x in embedding]
    
    async def create_embedding(
        self, 
        text: str, 
        tenant_id: str = None,
        metadata: Dict[str, Any] = None
    ) -> EmbeddingModel:
        """Cria embedding para um texto"""
        
        # Gera embedding
        vector = self._create_mock_embedding(text)
        
        # Salva no banco
        async with AsyncSessionLocal() as session:
            embedding = EmbeddingModel(
                content=text,
                vector=vector,
                metadata=metadata or {},
                tenant_id=tenant_id
            )
            
            session.add(embedding)
            await session.commit()
            await session.refresh(embedding)
            
            return embedding
    
    async def search_similar(
        self, 
        query: str, 
        tenant_id: str = None, 
        limit: int = 10
    ) -> List[Dict[str, Any]]:
        """Busca embeddings similares usando pgvector"""
        
        query_vector = self._create_mock_embedding(query)
        
        async with AsyncSessionLocal() as session:
            # Query com similaridade coseno usando pgvector
            sql_query = text("""
                SELECT 
                    id,
                    content,
                    metadata,
                    created_at,
                    1 - (vector <=> :query_vector) as similarity
                FROM embeddings
                WHERE (:tenant_id IS NULL OR tenant_id = :tenant_id)
                ORDER BY vector <=> :query_vector
                LIMIT :limit
            """)
            
            result = await session.execute(sql_query, {
                "query_vector": query_vector,
                "tenant_id": tenant_id,
                "limit": limit
            })
            
            rows = result.fetchall()
            
            return [
                {
                    "id": str(row.id),
                    "content": row.content,
                    "metadata": row.metadata,
                    "similarity": float(row.similarity),
                    "created_at": row.created_at.isoformat()
                }
                for row in rows
            ]