import type { IdeFilePreview } from '../types/pyduo';

export const IDE_FILE_PREVIEWS: IdeFilePreview[] = [
  {
    id: 'ola-duo',
    fileName: 'ola_duo.py',
    folder: '01_fundamentos',
    concept: 'Variáveis e f-strings',
    code: `# PyDuo · Exemplo ilustrativo (sem execução ativa nesta etapa)
mascote = "DUO"
etapa_atual = 1
trilha = "Python Essencial"

def apresentar_ambiente(nome: str, etapa: int) -> str:
    return f"Bem-vindo ao PyDuo! {nome} está pronto para a etapa {etapa}."

mensagem = apresentar_ambiente(mascote, etapa_atual)
print(mensagem)
print(f"Trilha selecionada: {trilha}")`,
    duoExplanation:
      'Este arquivo demonstra a estrutura básica de um script Python legível: constantes bem nomeadas, uma função tipada e uma f-string para montar a saudação.',
    highlights: [
      { line: 2, note: 'Declaração direta de strings sem precisar informar o tipo.' },
      { line: 6, note: 'Anotações de tipo (: str, : int, -> str) deixam o contrato claro.' },
      { line: 7, note: 'f-strings permitem interpolar variáveis com ótima leitura.' },
    ],
  },
  {
    id: 'estruturas',
    fileName: 'colecoes_resumo.py',
    folder: '03_colecoes',
    concept: 'Listas e dicionários',
    code: `# Exemplo de organização de progresso com dados em memória
aulas = [
    {"titulo": "Variáveis", "xp": 30, "concluida": True},
    {"titulo": "Condicionais", "xp": 40, "concluida": True},
    {"titulo": "Dicionários", "xp": 55, "concluida": False},
]

concluidas = [item["titulo"] for item in aulas if item["concluida"]]
xp_total = sum(item["xp"] for item in aulas if item["concluida"])

print(f"Aulas revisadas: {', '.join(concluidas)}")
print(f"XP acumulado: {xp_total}")`,
    duoExplanation:
      'Aqui combinamos lista e dicionário para representar aulas com propriedades distintas. A list comprehension filtra apenas o que foi concluído em uma única expressão legível.',
    highlights: [
      { line: 2, note: 'Listas de dicionários são comuns ao lidar com respostas JSON.' },
      { line: 8, note: 'Compreensão de lista cria uma nova coleção filtrada com clareza.' },
      { line: 9, note: 'sum() com expressão geradora evita criar listas intermediárias.' },
    ],
  },
  {
    id: 'modelo-modulo',
    fileName: 'modulo_dataclass.py',
    folder: '05_objetos',
    concept: 'Dataclasses e métodos',
    code: `# Exemplo de modelagem limpa usando dataclasses
from dataclasses import dataclass

@dataclass(frozen=True)
class TrilhaPython:
    nome: str
    aulas_totais: int
    xp_por_aula: int = 35

    def estimar_xp(self) -> int:
        return self.aulas_totais * self.xp_por_aula

fundamentos = TrilhaPython(nome="Fundamentos", aulas_totais=4)
print(f"{fundamentos.nome}: até {fundamentos.estimar_xp()} XP")`,
    duoExplanation:
      'O decorador @dataclass gera automaticamente __init__ e __repr__. Com frozen=True, o objeto fica imutável, reduzindo mudanças acidentais no estado.',
    highlights: [
      { line: 4, note: 'frozen=True protege os campos contra alterações inesperadas.' },
      { line: 8, note: 'Valor padrão evita repetir argumentos comuns.' },
      { line: 10, note: 'Método encapsula o cálculo ligado aos próprios atributos.' },
    ],
  },
];
