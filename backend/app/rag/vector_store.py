from typing import List, Dict, Any
from app.rag.loader import load_all_knowledge

class SimpleKnowledgeRetriever:
    def __init__(self):
        self.knowledge_base = load_all_knowledge()

    def query(self, search_terms: List[str], top_k: int = 3) -> List[Dict[str, Any]]:
        results = []
        for item in self.knowledge_base:
            score = 0
            text_content = (item.get("topic", "") + " " + item.get("content", "")).lower()
            for term in search_terms:
                if term.lower() in text_content:
                    score += 1
            if score > 0 or not search_terms:
                results.append((score, item))
        
        # Sort by match score descending
        results.sort(key=lambda x: x[0], reverse=True)
        return [r[1] for r in results[:top_k]]

retriever = SimpleKnowledgeRetriever()

def get_relevant_knowledge(query_signals: List[str]) -> List[Dict[str, Any]]:
    return retriever.query(query_signals)
