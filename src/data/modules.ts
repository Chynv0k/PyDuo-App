import type { BadgeItem, PythonModule, UserProgressState } from '../types/pyduo';

export const DUO_ASSETS = {
  mascotHero: '/src/assets/images/duo_mascot_hero_1798257114760.jpg',
  workspaceVisual: '/src/assets/images/pyduo_workspace_visual_1798257116315.jpg',
} as const;

export const PYTHON_MODULES: PythonModule[] = [
  {
    id: 'fundamentos',
    order: 1,
    title: '01. Fundamentos de Python',
    shortTitle: 'Fundamentos',
    level: 'Fundamentos',
    description:
      'Primeiros passos com sintaxe clara, variáveis, tipos primitivos e formatação de strings.',
    estimatedMinutes: 35,
    totalXp: 140,
    previewCode: `nome = "DUO"\nversao = 1\nativo = True\n\nprint(f"Olá, eu sou o {nome}!")\nprint(f"Ambiente pronto · etapa {versao}")`,
    duoTip:
      'Em Python, legibilidade faz parte do código. Prefira nomes descritivos como nome_usuario em vez de abreviações soltas.',
    lessons: [
      {
        id: 'fund-1',
        title: 'Variáveis e tipos básicos',
        durationMin: 8,
        xp: 30,
        summary: 'Strings, inteiros, decimais e booleanos com tipagem dinâmica.',
      },
      {
        id: 'fund-2',
        title: 'Entrada e saída no terminal',
        durationMin: 9,
        xp: 35,
        summary: 'Como exibir mensagens claras com print() e f-strings.',
      },
      {
        id: 'fund-3',
        title: 'Operadores aritméticos e lógicos',
        durationMin: 10,
        xp: 40,
        summary: 'Expressões matemáticas, comparações e combinações booleanas.',
      },
      {
        id: 'fund-4',
        title: 'Conversão segura de tipos',
        durationMin: 8,
        xp: 35,
        summary: 'Transformando texto em número sem quebrar a leitura.',
      },
    ],
  },
  {
    id: 'controle-fluxo',
    order: 2,
    title: '02. Controle de Fluxo',
    shortTitle: 'Fluxo',
    level: 'Fundamentos',
    description:
      'Estruturas condicionais, laços de repetição e lógica de decisão para scripts reais.',
    estimatedMinutes: 42,
    totalXp: 160,
    previewCode: `pontuacao = 85\n\nif pontuacao >= 90:\n    nivel = "Destaque"\nelif pontuacao >= 70:\n    nivel = "Consistente"\nelse:\n    nivel = "Em evolução"\n\nprint(f"Ritmo atual: {nivel}")`,
    duoTip:
      'Observe sempre a indentação de 4 espaços. Ela define quais instruções pertencem a cada bloco condicional ou laço.',
    lessons: [
      {
        id: 'fluxo-1',
        title: 'Condições com if, elif e else',
        durationMin: 10,
        xp: 40,
        summary: 'Ramificações claras para tomar decisões dentro do programa.',
      },
      {
        id: 'fluxo-2',
        title: 'Laço for e função range()',
        durationMin: 11,
        xp: 40,
        summary: 'Percorrendo sequências numéricas e coleções com segurança.',
      },
      {
        id: 'fluxo-3',
        title: 'Laço while e critérios de parada',
        durationMin: 11,
        xp: 40,
        summary: 'Evitando loops infinitos com condições bem definidas.',
      },
      {
        id: 'fluxo-4',
        title: 'Break, continue e match',
        durationMin: 10,
        xp: 40,
        summary: 'Refinando o controle em múltiplas ramificações.',
      },
    ],
  },
  {
    id: 'colecoes',
    order: 3,
    title: '03. Listas, Tuplas e Dicionários',
    shortTitle: 'Coleções',
    level: 'Intermediário',
    description:
      'Organize dados estruturados com as coleções nativas mais usadas no dia a dia em Python.',
    estimatedMinutes: 50,
    totalXp: 200,
    previewCode: `modulos = ["Fundamentos", "Fluxo", "Coleções"]\nprogresso = {\n    "usuario": "Léo",\n    "concluidos": 0,\n    "meta_diaria": 100,\n}\n\nfor item in modulos:\n    print(f"- {item}")`,
    duoTip:
      'Quando precisar buscar dados por chave legível, prefira dicionários. Para sequências ordenadas que mudam, listas são ideais.',
    lessons: [
      {
        id: 'col-1',
        title: 'Fatiamento e métodos de listas',
        durationMin: 12,
        xp: 50,
        summary: 'append(), pop(), slices e ordenação limpa.',
      },
      {
        id: 'col-2',
        title: 'Tuplas e desempacotamento',
        durationMin: 10,
        xp: 45,
        summary: 'Dados imutáveis e atribuição múltipla em uma linha.',
      },
      {
        id: 'col-3',
        title: 'Dicionários e acesso seguro com .get()',
        durationMin: 14,
        xp: 55,
        summary: 'Mapeando chaves e valores sem erros de chave ausente.',
      },
      {
        id: 'col-4',
        title: 'Compreensão de listas (list comprehensions)',
        durationMin: 14,
        xp: 50,
        summary: 'Transformações concisas e idiomáticas de sequências.',
      },
    ],
  },
  {
    id: 'funcoes',
    order: 4,
    title: '04. Funções e Modularização',
    shortTitle: 'Funções',
    level: 'Intermediário',
    description:
      'Divida problemas grandes em funções reutilizáveis, previsíveis e fáceis de manter.',
    estimatedMinutes: 48,
    totalXp: 190,
    previewCode: `def calcular_xp(aulas: int, bonus: int = 10) -> int:\n    base = aulas * 35\n    return base + bonus\n\ntotal = calcular_xp(3, bonus=20)\nprint(f"XP previsto: {total}")`,
    duoTip:
      'Uma boa função faz uma única coisa bem feita e devolve um valor claro. Anotações de tipo ajudam você e o editor.',
    lessons: [
      {
        id: 'func-1',
        title: 'Parâmetros, retorno e valores padrão',
        durationMin: 12,
        xp: 45,
        summary: 'Construindo assinaturas limpas e fáceis de ler.',
      },
      {
        id: 'func-2',
        title: 'Escopo local e global',
        durationMin: 11,
        xp: 45,
        summary: 'Prevenindo efeitos colaterais em projetos maiores.',
      },
      {
        id: 'func-3',
        title: 'Type hints e docstrings',
        durationMin: 13,
        xp: 50,
        summary: 'Documentando intenções para humanos e ferramentas.',
      },
      {
        id: 'func-4',
        title: 'Importando módulos e pacotes',
        durationMin: 12,
        xp: 50,
        summary: 'Organizando o código em arquivos independentes.',
      },
    ],
  },
  {
    id: 'poo',
    order: 5,
    title: '05. Orientação a Objetos',
    shortTitle: 'Objetos',
    level: 'Intermediário',
    description:
      'Modele entidades com classes, dataclasses, encapsulamento e composição simples.',
    estimatedMinutes: 55,
    totalXp: 220,
    previewCode: `from dataclasses import dataclass\n\n@dataclass\nclass Modulo:\n    titulo: str\n    xp: int\n\n    def resumo(self) -> str:\n        return f"{self.titulo} ({self.xp} XP)"`,
    duoTip:
      'Para classes focadas em guardar dados, @dataclass reduz código repetitivo e torna o modelo imediato de entender.',
    lessons: [
      {
        id: 'poo-1',
        title: 'Classes, atributos e __init__',
        durationMin: 14,
        xp: 55,
        summary: 'Criando moldes coesos para representar domínio real.',
      },
      {
        id: 'poo-2',
        title: 'Métodos e responsabilidade única',
        durationMin: 14,
        xp: 55,
        summary: 'Comportamentos ligados ao estado do objeto.',
      },
      {
        id: 'poo-3',
        title: 'Dataclasses na prática',
        durationMin: 13,
        xp: 55,
        summary: 'Estruturas tipadas com menos código boilerplate.',
      },
      {
        id: 'poo-4',
        title: 'Composição versus herança',
        durationMin: 14,
        xp: 55,
        summary: 'Mantendo arquiteturas flexíveis sem hierarquias profundas.',
      },
    ],
  },
  {
    id: 'automacao',
    order: 6,
    title: '06. Arquivos, Erros e Projetos',
    shortTitle: 'Prática',
    level: 'Prática',
    description:
      'Trate exceções com elegância, manipule arquivos JSON e planeje pequenos projetos de portfólio.',
    estimatedMinutes: 60,
    totalXp: 250,
    previewCode: `import json\nfrom pathlib import Path\n\narquivo = Path("progresso.json")\ndados = {"modulo": "Automação", "status": "planejado"}\n\nconteudo = json.dumps(dados, ensure_ascii=False, indent=2)\nprint(conteudo)`,
    duoTip:
      'Sempre use o gerenciador de contexto with ao abrir arquivos: ele garante o fechamento mesmo se ocorrer um erro.',
    lessons: [
      {
        id: 'auto-1',
        title: 'Lendo e escrevendo arquivos com pathlib',
        durationMin: 15,
        xp: 60,
        summary: 'Caminhos portáveis entre Linux, macOS e Windows.',
      },
      {
        id: 'auto-2',
        title: 'Tratamento de erros com try / except',
        durationMin: 15,
        xp: 65,
        summary: 'Capturando exceções específicas com mensagens úteis.',
      },
      {
        id: 'auto-3',
        title: 'Serialização com JSON',
        durationMin: 15,
        xp: 60,
        summary: 'Salvando e carregando dados estruturados em texto.',
      },
      {
        id: 'auto-4',
        title: 'Mini-projeto: organizador de notas',
        durationMin: 15,
        xp: 65,
        summary: 'Integrando funções, listas, dicionários e arquivos.',
      },
    ],
  },
];

export const ACHIEVEMENT_BADGES: BadgeItem[] = [
  {
    id: 'primeiro-passo',
    title: 'Primeiro Passo',
    requirement: 'Concluir 1 aula e sua atividade obrigatória',
    minCompletedLessons: 1,
    minXp: 0,
  },
  {
    id: 'ritmo-ativo',
    title: 'Base Sólida',
    requirement: 'Concluir o módulo Fundamentos (4 aulas)',
    minCompletedLessons: 4,
    minXp: 140,
  },
  {
    id: 'explorador-codigo',
    title: 'Lógica em Ação',
    requirement: 'Alcançar 300 XP em atividades concluídas',
    minCompletedLessons: 8,
    minXp: 300,
  },
  {
    id: 'mestre-trilha',
    title: 'Arquitetura Python',
    requirement: 'Concluir 16 aulas da trilha',
    minCompletedLessons: 16,
    minXp: 650,
  },
];

export const INITIAL_PROGRESS_STATE: UserProgressState = {
  completedLessonIds: [],
  readLessonIds: [],
  bookmarkedModuleIds: [],
  activityByDate: {},
  profile: {
    displayName: 'Estudante PyDuo',
    handle: '@estudante.pyduo',
    role: 'Trilha Python · Progresso salvo neste navegador',
    dailyGoalXp: 100,
  },
};
