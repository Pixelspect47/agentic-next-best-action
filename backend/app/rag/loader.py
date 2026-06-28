import os
import json
from typing import List, Dict, Any
from app.config import DATA_DIR

def load_sales_playbooks() -> List[Dict[str, Any]]:
    file_path = os.path.join(DATA_DIR, "sales_playbook.json")
    if os.path.exists(file_path):
        with open(file_path, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

def load_compliance_docs() -> List[Dict[str, Any]]:
    file_path = os.path.join(DATA_DIR, "soc2_compliance.txt")
    if os.path.exists(file_path):
        with open(file_path, "r", encoding="utf-8") as f:
            text = f.read()
            return [{
                "id": "soc2-01",
                "topic": "SOC2 Compliance & Security Documentation",
                "stage": "Technical Discussion",
                "content": text
            }]
    return []

def load_all_knowledge() -> List[Dict[str, Any]]:
    playbooks = load_sales_playbooks()
    compliance = load_compliance_docs()
    return playbooks + compliance
