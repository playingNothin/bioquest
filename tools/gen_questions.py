#!/usr/bin/env python3
"""Gera js/questions.js a partir do texto colado (fonte da verdade).
Uso: python3 -I tools/gen_questions.py <arquivo-txt>
"""
import json, re, sys
src = open(sys.argv[1], encoding="utf-8").read()

# categoria por faixa de id (conforme §6 do prompt e títulos do texto)
def cat_scat(qid):
    if 1 <= qid <= 8:   return ("Núcleo", "Organização celular")
    if 9 <= qid <= 15:  return ("Interfase", "Ciclo celular")
    if 16 <= qid <= 25: return ("Mitose e meiose", "Divisão celular")
    if 26 <= qid <= 29: return ("Metabolismo energético", "Respiração celular")
    if 30 <= qid <= 32: return ("Metabolismo energético", "Fermentação")
    if 33 <= qid <= 36: return ("Metabolismo energético", "Fotossíntese")
    if 37 <= qid <= 39: return ("Metabolismo energético", "Quimiossíntese")
    if 40 <= qid <= 43: return ("Embriologia, contracepção e ISTs", "Embriologia")
    if 44 <= qid <= 47: return ("Embriologia, contracepção e ISTs", "Métodos contraceptivos")
    if 48 <= qid <= 51: return ("Embriologia, contracepção e ISTs", "ISTs")
    return ("Histologia", "Tecidos")

block_pat = re.compile(r"\*\*(\d+)\.\s*(.*?)\*\*\n(.*?)(?=\n\*\*\d+\. |\n---\n\n\*\*\d+\. |\n# Parte 2)", re.S)
qs = []
for m in block_pat.finditer(src):
    qid = int(m.group(1))
    if qid < 1 or qid > 60 or f"q{qid}" in [q["id"] for q in qs]:
        continue
    stmt = m.group(2).strip()
    body = m.group(3)
    alts = {}
    for am in re.finditer(r"^([A-D])\)\s*(.*?)\.\s*$", body, re.M):
        alts[am.group(1)] = am.group(2).strip() + "."
    cor = re.search(r"Resposta correta:\s*([A-D])", body).group(1)
    expl = re.search(r"\*\*Explicação:\*\*\s*(.*?)(?=\n---|\Z)", body, re.S).group(1).strip()
    expl = re.sub(r"\s+", " ", expl)
    ordem = ["A", "B", "C", "D"]
    cat, scat = cat_scat(qid)
    qs.append({
        "id": f"q{qid}",
        "category": cat, "subcategory": scat,
        "question": stmt,
        "options": [{"id": f"{qid}-{L}", "text": alts[L]} for L in ordem],
        "correctId": f"{qid}-{cor}",
        "explanation": expl,
    })

qs.sort(key=lambda q: int(q["id"][1:]))
assert len(qs) == 60, f"esperadas 60, obtidas {len(qs)}: {[q['id'] for q in qs]}"
from collections import Counter
print(Counter((q["category"], q["subcategory"]) for q in qs))

out = "// Banco de questões — gerado por tools/gen_questions.py a partir do texto fornecido.\n"
out += "// NOTA: `var` (não `const`) para o banco ficar acessível como window.BIOQUEST_QUESTIONS\n"
out += "// em scripts clássicos — `const` de topo NÃO anexa ao window.\n"
out += "var BIOQUEST_QUESTIONS = " + json.dumps(qs, ensure_ascii=False, indent=1) + ";\n"
out += "\nif (typeof window !== \"undefined\") { window.BIOQUEST_QUESTIONS = BIOQUEST_QUESTIONS; }\n"
out += "if (typeof module !== \"undefined\" && module.exports) { module.exports = BIOQUEST_QUESTIONS; }\n"
open("js/questions.js", "w", encoding="utf-8").write(out)
print("OK → js/questions.js")
