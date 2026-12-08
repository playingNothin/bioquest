#!/usr/bin/env python3
"""Acrescenta q61..q120 ao banco existente, preservando q1..q60 intactas.

Uso: python3 -I tools/add_questions.py tools/novas-questoes.json
Cada item: {id, category, subcategory, question, options:[4 textos],
            correctId (ex.: '61-B'), explanation}
O script valida (berdadeiro/4 alternativas/gabarito/explicação/duplicata) e
regrava js/questions.js mantendo os objetos antigos byte a byte no JSON.
"""
import json, re, sys
from collections import Counter

src_new = sys.argv[1]
new_qs = json.load(open(src_new, encoding="utf-8"))
_raw = open("js/questions.js", encoding="utf-8").read()
old = json.loads(_raw.split("BIOQUEST_QUESTIONS = ", 1)[1].rsplit(";\n", 1)[0])
assert len(old) == 60 and old[0]["id"] == "q1" and old[-1]["id"] == "q60", "banco inesperado"

def norm(s):
    s = re.sub(r"[^a-z0-9 ]", " ", s.lower())
    return " ".join(s.split())

seen_q = {norm(q["question"]) for q in old}
seen_ids = {q["id"] for q in old}
for q in new_qs:
    assert q["id"] not in seen_ids, f"id repetido: {q['id']}"
    assert norm(q["question"]) not in seen_q, f"enunciado duplicado: {q['question']}"
    assert len(q["options"]) == 4, q["id"]
    assert len(set(o["text"] for o in q["options"])) == 4, f"{q['id']}: alternativa duplicada"
    assert any(o["id"] == q["correctId"] for o in q["options"]), f"{q['id']}: gabarito inválido"
    assert q["explanation"].strip(), f"{q['id']}: sem explicação"
    seen_ids.add(q["id"]); seen_q.add(norm(q["question"]))

out = old + new_qs
print("total:", len(out))
print(Counter(q["subcategory"] for q in new_qs))
text = "// Banco de questões — q1..q60 do texto original + q61..q120 das aulas/PDFs e vídeos.\n"
text += "// NÃO editar à mão: regenerar com tools/gen_questions.py / tools/add_questions.py.\n"
text += "// `var` (não `const`) para ficar acessível como window.BIOQUEST_QUESTIONS.\n"
text += "var BIOQUEST_QUESTIONS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n"
text += "\nif (typeof window !== \"undefined\") { window.BIOQUEST_QUESTIONS = BIOQUEST_QUESTIONS; }\n"
text += "if (typeof module !== \"undefined\" && module.exports) { module.exports = BIOQUEST_QUESTIONS; }\n"
open("js/questions.js", "w", encoding="utf-8").write(text)
print("OK → js/questions.js (" + str(len(out)) + " questões)")
