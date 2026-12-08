#!/usr/bin/env python3
"""Fase 2 (Telaris): aplica correcoes sustentadas pela auditoria adversarial.
Preserva IDs q1..q120 e todo o conteudo aprovado (99 questoes intactas).
Uso: python3 -I tools/fix_bank_fase2.py
Saida esperada: 21 questoes corrigidas (2 FALHOU + 19 REVISAR).
"""
import json, re

raw = open("js/questions.js", encoding="utf-8").read()
QS = json.loads(raw.split("BIOQUEST_QUESTIONS = ", 1)[1].rsplit(";\n", 1)[0])
by_id = {q["id"]: q for q in QS}
assert len(QS) == 120

def q(qid):
    return by_id[qid]

def set_opt(qid, oid, text):
    for o in q(qid)["options"]:
        if o["id"] == oid:
            o["text"] = text
            return
    raise AssertionError(f"{qid} sem opcao {oid}")

def strip_artifact(qid):
    q(qid)["explanation"] = re.sub(r"\s*####.*$", "", q(qid)["explanation"]).strip()

changed = set()

# --- FALHOU ---
# q78 gabarito invertido: chave B -> A (explicacao ja desceve a correta)
q("q78")["correctId"] = "78-A"; changed.add("q78")
# q112 cronologia: organogenese nas semanas 3-8; feto = crescimento/maturacao
set_opt("q112", "112-B", "Ao final da 8ª semana após a fecundação, quando os órgãos primordiais já se formaram e predomina o crescimento.")
q("q112")["explanation"] = "Entre a 3ª e a 8ª semana os folhetos se transformam em órgãos (organogênese). Ao final da 8ª semana após a fecundação termina o período embrionário e começa o período fetal, de crescimento e maturação."
changed.add("q112")

# --- artefatos editoriais #### (5) ---
for qid in ["q29", "q32", "q36", "q43", "q47"]:
    strip_artifact(qid); changed.add(qid)

# --- REVISAR conceituais ---
# q60 grafia: ordem canonica + nucleacao
set_opt("q60", "60-C", "É estriado e involuntário, com contração rítmica (sístole e diástole).")
q("q60")["explanation"] = "O músculo cardíaco é estriado (com estrias), mas funciona involuntariamente, com contrações rítmicas vigorosas. Células uni ou binucleadas, núcleo central."
changed.add("q60")
# q64 heterocromatina: gradiente, nao absoluto
set_opt("q64", "64-A", "A eucromatina é geralmente mais acessível e transcrita (nucleossomos mais separados) e a heterocromatina é geralmente mais condensada e menos transcrita.")
q("q64")["explanation"] = "Na eucromatina os nucleossomos ficam mais separados e o DNA tende a ser lido; na heterocromatina ficam mais condensados e tendem a não ser transcritos. É um gradiente: a heterocromatina facultativa pode ser ativada."
changed.add("q64")
# q72 centriolos: escopo animal
q("q72")["question"] = "Em células animais, além do DNA, o que também é duplicado durante a fase S da interfase?"
q("q72")["explanation"] = "Em células animais, na fase S são duplicados o DNA e o centrossomo (centríolos), preparando a célula para a divisão. Células vegetais superiores não têm centríolos."
changed.add("q72")
# q76 denominador: ciclo, nao tempo de vida
set_opt("q76", "76-B", "A interfase.")
q("q76")["question"] = "Qual etapa ocupa a maior parte do ciclo celular?"
q("q76")["explanation"] = "A interfase é a fase mais longa do ciclo celular (os slides indicam cerca de 90% do ciclo), pois nela a célula realiza suas atividades e se prepara para dividir."
changed.add("q76")
# q83 quiasmas: bivalentes na placa
set_opt("q83", "83-A", "Os cromossomos homólogos se alinham na placa metafásica como bivalentes (pares), prontos para se separar na anáfase I.")
q("q83")["explanation"] = "Na metáfase I, os pares de homólogos (bivalentes) se orientam na placa metafásica. Os quiasmas, da prófase I, mantêm os homólogos pareados até a anáfase I."
changed.add("q83")
# q94/q97 ATP: valor moderno com nota historica
set_opt("q94", "94-A", "Glicólise: 2 ATPs líquidos; ciclo de Krebs: 2 ATPs; cadeia transportadora: cerca de 26 a 28 ATPs; total aproximado de 30 a 32 ATPs (modelos didáticos antigos citavam 38).")
q("q94")["explanation"] = "Pelas contas atuais, a glicose rende cerca de 30 a 32 ATPs (glicólise 2 líquidos, ciclo de Krebs 2 e cadeia transportadora 26–28, conforme a lançadeira de NADH). O valor clássico de 38 ATPs era teórico e hoje é considerado superestimado."
changed.add("q94")
set_opt("q97", "97-C", "Fermentação: 2 ATPs; respiração aeróbica: cerca de 30 ATPs.")
q("q97")["explanation"] = "A fermentação rende só 2 ATPs (apenas a glicólise), muito menos que os cerca de 30 ATPs da respiração aeróbica completa (modelos antigos citavam 38)."
changed.add("q97")
# q98 lactato/cambra
set_opt("q98", "98-A", "O sabor azedo das coalhadas e dos iogurtes (acúmulo de ácido lático) e a fadiga muscular em exercícios intensos com baixa oferta de oxigênio.")
q("q98")["explanation"] = "O ácido lático dá o sabor azedo a iogurtes e coalhadas. No músculo, em esforço intenso com pouca oferta de oxigênio, a célula recorre à fermentação lática — o lactato não é a causa direta da câimbra, que é multifatorial."
changed.add("q98")
# q103 Elysia: kleptoplastia, HGT debatido
set_opt("q103", "103-B", "Ela sequestra e mantém funcionais por algum tempo os cloroplastos das algas de que se alimenta (kleptoplastia); a transferência de genes algais é debatida.")
q("q103")["explanation"] = "Elysia chlorotica retém cloroplastos funcionais das algas (kleptoplastia) e fotossintetiza por semanas. Se genes da alga foram incorporados ao seu genoma é controverso — a hipótese clássica apoia-se em poucos genes relatados, contestados por estudos genômicos posteriores."
changed.add("q103")
# q114 eficacia: uso perfeito
set_opt("q114", "114-B", "Impedem a ovulação e a passagem dos espermatozoides para o útero; eficácia de até 99,8% com uso correto e consistente (no uso típico, menor).")
q("q114")["explanation"] = "Injetável e adesivo são hormonais: inibem a ovulação e dificultam a passagem dos espermatozoides. Os 99,8% valem para o uso correto e consistente; no uso típico a eficácia é menor."
changed.add("q114")
# q116 CE: nomear levonorgestrel + OMS 5 dias
set_opt("q116", "116-A", "A pílula de levonorgestrel deve ser tomada idealmente até 72 horas após a relação (quanto antes, melhor); outros esquemas podem ser usados até 5 dias, conforme orientação médica — e não protege contra ISTs.")
q("q116")["explanation"] = "A contracepção de emergência de levonorgestrel funciona melhor nas primeiras 72h; a OMS admite outros esquemas até 5 dias. Não protege contra ISTs nem interrompe gravidez estabelecida."
changed.add("q116")
# q118 ranking: remover ordinal nao verificado
set_opt("q118", "118-B", "É um dos cânceres mais incidentes entre as mulheres no Brasil, associado a tipos de HPV preveníveis por vacina.")
q("q118")["explanation"] = "O câncer do colo do útero está entre os mais incidentes entre mulheres no Brasil e é causado por tipos oncogênicos de HPV, preveníveis por vacinação."
changed.add("q118")
# q120 fonte de difusao
set_opt("q120", "120-B", "Células justapostas, pouca matriz, avascularizado (nutrido por difusão a partir do conjuntivo subjacente, através da lâmina basal) e único tecido com origem nos três folhetos.")
changed.add("q120")

# q27/q36: corretas, nao ensinadas no texto extraido -> mantidas com nota (sem mudanca de conteudo)
# (auditoria: REVISAR por alinhamento documental, nao por erro; sem correcao de conteudo)

# validacoes
for qq in QS:
    assert len(qq["options"]) == 4 and qq["explanation"].strip(), qq["id"]
    assert any(o["id"] == qq["correctId"] for o in qq["options"]), qq["id"]
    assert "####" not in qq["explanation"] and "####" not in qq["question"], qq["id"]
for qid in changed:
    qq = q(qid)
    correct = [o for o in qq["options"] if o["id"] == qq["correctId"]][0]
    print(qid, "->", qq["correctId"], "|", correct["text"][:80])

text = "// Banco de questões — q1..q60 do texto original + q61..q120 das aulas/PDFs e vídeos.\n"
text += "// NÃO editar à mão: regenerar com tools/gen_questions.py / tools/add_questions.py.\n"
text += "// `var` (não `const`) para ficar acessível como window.BIOQUEST_QUESTIONS.\n"
text += "var BIOQUEST_QUESTIONS = " + json.dumps(QS, ensure_ascii=False, indent=1) + ";\n"
text += "\nif (typeof window !== \"undefined\") { window.BIOQUEST_QUESTIONS = BIOQUEST_QUESTIONS; }\n"
text += "if (typeof module !== \"undefined\" && module.exports) { module.exports = BIOQUEST_QUESTIONS; }\n"
open("js/questions.js", "w", encoding="utf-8").write(text)
print(f"\nOK: {len(changed)} questões corrigidas: {sorted(changed, key=lambda s: int(s[1:]))}")
print("inalteradas:", 120 - len(changed))
