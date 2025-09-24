import asyncio
import json
from typing import AsyncGenerator, Dict, Any
from datetime import datetime

class ChatService:
    """Serviço de chat com simulação de streaming"""
    
    def __init__(self):
        self.conversations = {}
    
    async def stream_chat(
        self, 
        message: str, 
        conversation_id: str = None
    ) -> AsyncGenerator[Dict[str, Any], None]:
        """Simula streaming de resposta de chat"""
        
        # Resposta simulada baseada na mensagem
        responses = [
            "Olá! Sou o assistente IA do OneMage.",
            "Como posso ajudá-lo hoje?",
            "Estou aqui para responder suas perguntas sobre a plataforma.",
            "Há algo específico que gostaria de saber?"
        ]
        
        # Escolhe resposta baseada na mensagem
        if "olá" in message.lower() or "oi" in message.lower():
            base_response = "Olá! Como posso ajudá-lo?"
        elif "como" in message.lower() and "funciona" in message.lower():
            base_response = "O OneMage funciona como uma plataforma SaaS moderna com recursos de IA integrados. Posso explicar mais detalhes sobre qualquer funcionalidade específica."
        elif "ajuda" in message.lower():
            base_response = "Claro! Estou aqui para ajudar. Você pode me perguntar sobre funcionalidades da plataforma, configurações ou qualquer dúvida técnica."
        else:
            base_response = f"Entendi sua pergunta sobre '{message}'. Esta é uma resposta simulada do sistema de IA. Em produção, aqui seria processada por um modelo LLM real."
        
        # Simula streaming palavra por palavra
        words = base_response.split()
        
        for i, word in enumerate(words):
            chunk = {
                "type": "chunk",
                "content": word + " ",
                "timestamp": datetime.utcnow().isoformat(),
                "conversation_id": conversation_id
            }
            
            yield chunk
            await asyncio.sleep(0.1)  # Simula latência de streaming
        
        # Chunk final
        yield {
            "type": "complete",
            "full_response": base_response,
            "timestamp": datetime.utcnow().isoformat(),
            "conversation_id": conversation_id
        }
    
    async def single_chat(self, message: str, conversation_id: str = None) -> str:
        """Chat sem streaming"""
        chunks = []
        async for chunk in self.stream_chat(message, conversation_id):
            if chunk["type"] == "chunk":
                chunks.append(chunk["content"])
        
        return "".join(chunks).strip()