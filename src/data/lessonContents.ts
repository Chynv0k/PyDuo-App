import type { LessonContent } from '../types/pyduo';

export const LESSON_CONTENTS: Record<string, LessonContent> = {
  // 01. Fundamentos de Python
  'fund-1': {
    explanation:
      'Em Python, variáveis são nomes ligados a valores na memória. A linguagem usa tipagem dinâmica, ou seja, você não precisa declarar o tipo antes de atribuir um valor: textos viram str, números inteiros viram int, decimais viram float e valores lógicos viram bool.',
    codeExample: `nome = "DUO"\nidade = 2\nnota = 9.5\nativo = True\n\nprint(type(nome))   # <class 'str'>\nprint(type(idade))  # <class 'int'>`,
    keyPoints: [
      'Use nomes descritivos em snake_case (ex.: nome_aluno).',
      'Booleanos em Python começam com letra maiúscula: True e False.',
      'A função type() ajuda a confirmar o tipo atual de um valor.',
    ],
    activity: {
      prompt: 'Qual é o tipo de dado da variável ativo = True em Python?',
      options: ['str', 'bool', 'int', 'float'],
      correctIndex: 1,
      explanation: 'True e False representam valores lógicos do tipo bool (booleano).',
    },
  },
  'fund-2': {
    explanation:
      'A função print() exibe informações na saída do terminal. Para combinar texto fixo com valores de variáveis de forma limpa, utilize f-strings colocando a letra f antes das aspas e o nome da variável entre chaves {}.',
    codeExample: `modulo = "Fundamentos"\naula = 2\n\nprint(f"Estudando {modulo} - aula {aula}")`,
    keyPoints: [
      'f-strings são mais legíveis do que somar várias strings com +.',
      'Você pode avaliar expressões simples dentro das chaves, como {aula + 1}.',
    ],
    activity: {
      prompt: 'Qual sintaxe usa corretamente uma f-string para exibir a variável nome?',
      options: [
        'print("Olá, {nome}")',
        'print(f"Olá, {nome}")',
        'print("Olá, " + f{nome})',
        'print(f"Olá, [nome]")',
      ],
      correctIndex: 1,
      explanation: 'Sem o prefixo f antes das aspas, {nome} é impresso como texto literal.',
    },
  },
  'fund-3': {
    explanation:
      'Python oferece operadores aritméticos (+, -, *, /, //, %, **), comparações (==, !=, <, >) e operadores lógicos (and, or, not). Lembre-se de usar == para comparar igualdade e = apenas para atribuição.',
    codeExample: `xp = 30\nbonus = 10\ntotal = xp + bonus\naprovado = total >= 40 and xp > 0\n\nprint(aprovado)  # True`,
    keyPoints: [
      'Use // para divisão inteira e % para obter o resto da divisão.',
      'O operador and exige que todas as condições sejam verdadeiras.',
    ],
    activity: {
      prompt: 'Qual operador verifica se dois valores são iguais em Python?',
      options: ['=', '===', '==', ':='],
      correctIndex: 2,
      explanation: 'O sinal = atribui um valor; == compara se dois valores são iguais.',
    },
  },
  'fund-4': {
    explanation:
      'Valores lidos como texto precisam ser convertidos antes de cálculos numéricos. As funções int(), float() e str() transformam valores entre os tipos básicos de forma explícita e legível.',
    codeExample: `texto_xp = "50"\nnumero_xp = int(texto_xp)\nresultado = numero_xp + 25\n\nprint(str(resultado) + " XP")`,
    keyPoints: [
      'Somar int com str gera erro de tipo (TypeError).',
      'Converta sempre na fronteira onde o dado entra no programa.',
    ],
    activity: {
      prompt: 'Qual função converte o texto "42" para o número inteiro 42?',
      options: ['str("42")', 'int("42")', 'bool("42")', 'len("42")'],
      correctIndex: 1,
      explanation: 'int() converte uma string numérica inteira para o tipo int.',
    },
  },

  // 02. Controle de Fluxo
  'fluxo-1': {
    explanation:
      'Estruturas condicionais decidem qual bloco de código será executado conforme uma expressão lógica. Em Python, os blocos são definidos pelos dois-pontos (:) e pela indentação de 4 espaços.',
    codeExample: `nota = 8\n\nif nota >= 9:\n    print("Excelente")\nelif nota >= 6:\n    print("Aprovado")\nelse:\n    print("Revisar conteúdo")`,
    keyPoints: [
      'Apenas o primeiro ramo verdadeiro em uma cadeia if/elif/else é executado.',
      'Mantenha a indentação consistente em todo o bloco.',
    ],
    activity: {
      prompt: 'Qual palavra-chave representa uma segunda condição alternativa em Python?',
      options: ['else if', 'elseif', 'elif', 'switch'],
      correctIndex: 2,
      explanation: 'Em Python, a contração oficial para "else if" é elif.',
    },
  },
  'fluxo-2': {
    explanation:
      'O laço for percorre elementos de uma sequência (como listas, strings ou intervalos gerados por range()). É ideal quando você sabe ou tem uma coleção definida para iterar.',
    codeExample: `for numero in range(1, 4):\n    print(f"Passo {numero}")`,
    keyPoints: [
      'range(1, 4) gera 1, 2 e 3 (o limite superior não é incluído).',
      'Dê nomes claros à variável do laço, como item ou aula.',
    ],
    activity: {
      prompt: 'Quais números são gerados por range(0, 3)?',
      options: ['0, 1, 2, 3', '1, 2, 3', '0, 1, 2', '1, 2'],
      correctIndex: 2,
      explanation: 'Em range(inicio, fim), o valor inicial é incluído e o valor final é excluído.',
    },
  },
  'fluxo-3': {
    explanation:
      'O laço while repete um bloco enquanto uma condição permanecer verdadeira. Para evitar laços infinitos, garanta que algo dentro do bloco altere a condição de parada.',
    codeExample: `tentativas = 3\n\nwhile tentativas > 0:\n    print(f"Restam {tentativas}")\n    tentativas -= 1`,
    keyPoints: [
      'Sempre atualize a variável de controle dentro do laço.',
      'Use while quando o número exato de repetições não for conhecido antes.',
    ],
    activity: {
      prompt: 'O que acontece se a condição de um laço while nunca se tornar falsa?',
      options: [
        'O Python ignora o bloco',
        'Ocorre um laço infinito',
        'Ele para automaticamente após 100 voltas',
        'Converte automaticamente para for',
      ],
      correctIndex: 1,
      explanation: 'Sem critério de parada atingido, o while continua executando indefinidamente.',
    },
  },
  'fluxo-4': {
    explanation:
      'break encerra o laço imediatamente, enquanto continue pula o restante da iteração atual e vai para a próxima. Já match/case (Python 3.10+) organiza comparações de múltiplos padrões.',
    codeExample: `for n in range(1, 6):\n    if n == 2:\n        continue\n    if n == 4:\n        break\n    print(n)  # exibe 1 e 3`,
    keyPoints: [
      'break interrompe todo o laço.',
      'continue apenas avança para a próxima volta.',
    ],
    activity: {
      prompt: 'Qual instrução pula apenas a iteração atual e continua o laço?',
      options: ['break', 'stop', 'continue', 'pass'],
      correctIndex: 2,
      explanation: 'continue ignora o restante do corpo na volta atual e segue para a próxima.',
    },
  },

  // 03. Listas, Tuplas e Dicionários
  'col-1': {
    explanation:
      'Listas armazenam sequências ordenadas e mutáveis entre colchetes []. Você pode adicionar itens com append(), remover com pop() e acessar fatias com [inicio:fim].',
    codeExample: `temas = ["variáveis", "fluxo"]\ntemas.append("listas")\n\nprint(temas[0])     # variáveis\nprint(temas[1:])    # ['fluxo', 'listas']`,
    keyPoints: [
      'O primeiro índice de uma lista em Python é sempre 0.',
      'Índices negativos acessam do final para o começo (ex.: temas[-1]).',
    ],
    activity: {
      prompt: 'Qual método adiciona um novo elemento ao final de uma lista?',
      options: ['add()', 'push()', 'append()', 'insertEnd()'],
      correctIndex: 2,
      explanation: 'O método nativo de listas em Python para incluir ao final é append().',
    },
  },
  'col-2': {
    explanation:
      'Tuplas são sequências ordenadas e imutáveis definidas com parênteses (). Elas são ótimas para pares fixos e suportam desempacotamento direto em variáveis.',
    codeExample: `coordenada = (10, 20)\nx, y = coordenada\n\nprint(f"X={x}, Y={y}")`,
    keyPoints: [
      'Depois de criada, uma tupla não aceita alteração de seus elementos.',
      'Desempacotamento exige a mesma quantidade de variáveis e itens.',
    ],
    activity: {
      prompt: 'Qual é a principal diferença entre uma tupla e uma lista?',
      options: [
        'Tuplas só aceitam números',
        'Tuplas são imutáveis após a criação',
        'Listas não têm ordem',
        'Tuplas usam chaves {}',
      ],
      correctIndex: 1,
      explanation: 'Tuplas não podem ser alteradas após criadas, protegendo dados fixos.',
    },
  },
  'col-3': {
    explanation:
      'Dicionários associam chaves únicas a valores usando chaves {}. O método .get(chave, padrao) evita erro caso a chave ainda não exista.',
    codeExample: `aluno = {"nome": "DUO", "nivel": 1}\n\nprint(aluno.get("nome"))\nprint(aluno.get("xp", 0))  # 0 se não existir`,
    keyPoints: [
      'Chaves permitem buscar dados pelo significado em vez de posição numérica.',
      'Use .get() quando uma chave puder estar ausente.',
    ],
    activity: {
      prompt: 'Qual vantagem de usar aluno.get("xp", 0) em vez de aluno["xp"]?',
      options: [
        'Apaga a chave automaticamente',
        'Evita KeyError retornando 0 se a chave não existir',
        'Converte o dicionário em lista',
        'Ordena as chaves em ordem alfabética',
      ],
      correctIndex: 1,
      explanation: 'O segundo argumento de .get() funciona como valor padrão seguro.',
    },
  },
  'col-4': {
    explanation:
      'List comprehensions permitem transformar e filtrar sequências em uma única expressão limpa e idiomática em Python.',
    codeExample: `numeros = [1, 2, 3, 4]\ndobros_pares = [n * 2 for n in numeros if n % 2 == 0]\nprint(dobros_pares)  # [4, 8]`,
    keyPoints: [
      'Use quando a transformação for curta e clara.',
      'Se a lógica ficar complexa, prefira um laço for tradicional.',
    ],
    activity: {
      prompt: 'Qual lista resulta de [x * 2 for x in [1, 2, 3]]?',
      options: ['[1, 2, 3]', '[2, 4, 6]', '[1, 4, 9]', '[3, 4, 5]'],
      correctIndex: 1,
      explanation: 'Cada item x da lista original é multiplicado por 2.',
    },
  },

  // 04. Funções e Modularização
  'func-1': {
    explanation:
      'Funções agrupam código reutilizável com def. Elas podem receber parâmetros com valores padrão e devolver um resultado usando return.',
    codeExample: `def saudar(nome="visitante"):\n    return f"Olá, {nome}!"\n\nprint(saudar("Léo"))`,
    keyPoints: [
      'Parâmetros com valor padrão devem vir depois dos obrigatórios.',
      'Sem return explícito, a função devolve None.',
    ],
    activity: {
      prompt: 'Qual valor uma função retorna se não possuir a instrução return?',
      options: ['0', 'False', 'None', '""'],
      correctIndex: 2,
      explanation: 'Em Python, funções sem return explícito retornam None.',
    },
  },
  'func-2': {
    explanation:
      'Variáveis criadas dentro de uma função pertencem ao escopo local e não vazam para fora. Passar entradas por parâmetro e devolver resultados torna o código mais previsível.',
    codeExample: `def somar(a, b):\n    resultado = a + b\n    return resultado\n\ntotal = somar(5, 7)`,
    keyPoints: [
      'Evite alterar variáveis globais dentro de funções.',
      'Escopo isolado facilita testes e depuração.',
    ],
    activity: {
      prompt: 'Onde uma variável declarada dentro de uma função pode ser acessada diretamente?',
      options: [
        'Em qualquer arquivo do projeto',
        'Apenas no escopo local da própria função',
        'Somente após encerrar o programa',
        'Em todas as classes automaticamente',
      ],
      correctIndex: 1,
      explanation: 'Variáveis locais existem apenas durante a execução da função onde foram criadas.',
    },
  },
  'func-3': {
    explanation:
      'Type hints (dicas de tipo) documentam os tipos esperados nos parâmetros e no retorno, enquanto docstrings explicam o propósito da função.',
    codeExample: `def calcular_xp(aulas: int, valor: int = 30) -> int:\n    """Retorna o XP total com base na quantidade de aulas."""\n    return aulas * valor`,
    keyPoints: [
      'Docstrings usam aspas triplas logo abaixo da definição.',
      'Type hints ajudam editores e revisões de código.',
    ],
    activity: {
      prompt: 'O que -> int indica na assinatura def somar(a: int, b: int) -> int:?',
      options: [
        'Que a função não aceita parâmetros',
        'O tipo esperado do valor retornado',
        'Que o código só aceita comentários',
        'Uma conversão automática para texto',
      ],
      correctIndex: 1,
      explanation: 'A seta -> seguida de um tipo documenta o retorno esperado da função.',
    },
  },
  'func-4': {
    explanation:
      'À medida que o projeto cresce, dividimos funções em módulos (arquivos .py) e usamos import ou from ... import ... para reutilizá-las.',
    codeExample: `from math import sqrt\n\nraiz = sqrt(16)\nprint(raiz)  # 4.0`,
    keyPoints: [
      'Importe apenas o que o arquivo realmente utiliza.',
      'Evite nomes de arquivo que colidam com módulos da biblioteca padrão.',
    ],
    activity: {
      prompt: 'Qual instrução importa apenas a função sqrt do módulo math?',
      options: [
        'include math.sqrt',
        'from math import sqrt',
        'import sqrt from math',
        'require("math/sqrt")',
      ],
      correctIndex: 1,
      explanation: 'A sintaxe padrão em Python é from <modulo> import <nome>.',
    },
  },

  // 05. Orientação a Objetos
  'poo-1': {
    explanation:
      'Classes definem moldes para objetos que combinam dados (atributos) e comportamentos (métodos). O método __init__ inicializa cada nova instância.',
    codeExample: `class Aluno:\n    def __init__(self, nome: str):\n        self.nome = nome\n\npessoa = Aluno("Ana")\nprint(pessoa.nome)`,
    keyPoints: [
      'Por convenção, nomes de classes usam PascalCase (ex.: ModuloPython).',
      'self refere-se à instância atual do objeto.',
    ],
    activity: {
      prompt: 'Qual método especial é chamado para inicializar um novo objeto em Python?',
      options: ['__start__', '__create__', '__init__', '__newobj__'],
      correctIndex: 2,
      explanation: '__init__ recebe self e os argumentos iniciais para configurar a instância.',
    },
  },
  'poo-2': {
    explanation:
      'Métodos são funções pertencentes a uma classe. Mantê-los focados em uma responsabilidade clara deixa os objetos fáceis de evoluir e testar.',
    codeExample: `class Contador:\n    def __init__(self):\n        self.valor = 0\n\n    def incrementar(self):\n        self.valor += 1`,
    keyPoints: [
      'O primeiro parâmetro de um método de instância é self.',
      'Evite métodos longos que misturam regras e exibição.',
    ],
    activity: {
      prompt: 'O que o parâmetro self representa dentro de um método de instância?',
      options: [
        'O módulo inteiro',
        'A própria instância do objeto',
        'O último erro lançado',
        'Uma constante global',
      ],
      correctIndex: 1,
      explanation: 'self permite acessar e atualizar os atributos daquela instância específica.',
    },
  },
  'poo-3': {
    explanation:
      'O decorador @dataclass gera automaticamente __init__, __repr__ e comparação de igualdade para classes voltadas principalmente a dados estruturados.',
    codeExample: `from dataclasses import dataclass\n\n@dataclass\nclass Aula:\n    titulo: str\n    xp: int`,
    keyPoints: [
      'Reduz código repetitivo em modelos de dados.',
      'Pode usar frozen=True para tornar instâncias imutáveis.',
    ],
    activity: {
      prompt: 'Qual é um benefício direto de usar @dataclass?',
      options: [
        'Gera automaticamente __init__ e __repr__',
        'Remove a necessidade de importar módulos',
        'Impede o uso de funções',
        'Executa o código mais rápido que C',
      ],
      correctIndex: 0,
      explanation: '@dataclass elimina boilerplate criando métodos básicos automaticamente.',
    },
  },
  'poo-4': {
    explanation:
      'Composição significa construir um objeto usando outros objetos como atributos. Costuma gerar arquiteturas mais flexíveis do que cadeias profundas de herança.',
    codeExample: `class Trilha:\n    def __init__(self, modulos):\n        self.modulos = modulos`,
    keyPoints: [
      'Prefira "tem um" (composição) quando não houver relação estrita "é um".',
      'Objetos menores são mais simples de substituir e testar.',
    ],
    activity: {
      prompt: 'Em Python, o que caracteriza composição?',
      options: [
        'Um objeto conter referências a outros objetos como atributos',
        'Copiar o mesmo código em três arquivos',
        'Usar apenas variáveis globais',
        'Remover todos os tipos de retorno',
      ],
      correctIndex: 0,
      explanation: 'Na composição, classes colaboram combinando objetos independentes.',
    },
  },

  // 06. Arquivos, Erros e Projetos
  'auto-1': {
    explanation:
      'A biblioteca pathlib fornece a classe Path para lidar com caminhos de arquivo de forma portável entre Windows, macOS e Linux. Sempre use with para fechar arquivos com segurança.',
    codeExample: `from pathlib import Path\n\ncaminho = Path("notas.txt")\nwith caminho.open("w", encoding="utf-8") as arq:\n    arq.write("Olá, PyDuo!")`,
    keyPoints: [
      'Sempre informe encoding="utf-8" ao lidar com acentos.',
      'O bloco with fecha o arquivo mesmo se ocorrer um erro.',
    ],
    activity: {
      prompt: 'Por que usar o bloco with ao abrir arquivos em Python?',
      options: [
        'Apenas para deixar o texto colorido',
        'Para garantir o fechamento automático do arquivo',
        'Para impedir a leitura de strings',
        'Para criar pastas automaticamente',
      ],
      correctIndex: 1,
      explanation: 'O gerenciador de contexto with fecha o recurso assim que o bloco termina.',
    },
  },
  'auto-2': {
    explanation:
      'Blocos try / except capturam exceções esperadas sem derrubar o programa inteiro. Capture sempre exceções específicas (como ValueError ou FileNotFoundError).',
    codeExample: `try:\n    numero = int("abc")\nexcept ValueError:\n    print("Informe apenas dígitos inteiros.")`,
    keyPoints: [
      'Evite except: vazio, pois esconde bugs inesperados.',
      'Use mensagens claras para orientar quem usa o programa.',
    ],
    activity: {
      prompt: 'Qual boa prática deve ser seguida ao escrever blocos try / except?',
      options: [
        'Capturar exceções específicas como ValueError',
        'Sempre ignorar qualquer erro sem avisar',
        'Substituir todo if por try',
        'Usar apenas dentro de classes',
      ],
      correctIndex: 0,
      explanation: 'Tratar exceções específicas evita silenciar falhas graves inesperadas.',
    },
  },
  'auto-3': {
    explanation:
      'O módulo nativo json converte dicionários e listas em texto JSON (json.dumps) e faz o caminho inverso (json.loads).',
    codeExample: `import json\n\ndados = {"curso": "PyDuo", "concluido": True}\ntexto = json.dumps(dados, ensure_ascii=False)\nprint(texto)`,
    keyPoints: [
      'ensure_ascii=False preserva acentos diretamente no texto JSON.',
      'JSON é o formato padrão para APIs e persistência simples.',
    ],
    activity: {
      prompt: 'Qual função converte um dicionário Python em uma string JSON?',
      options: ['json.parse()', 'json.dumps()', 'json.loads()', 'json.toText()'],
      correctIndex: 1,
      explanation: 'dumps significa "dump string": serializa dados Python em texto JSON.',
    },
  },
  'auto-4': {
    explanation:
      'Um bom mini-projeto combina leitura de dados, funções puras para regras de negócio e persistência simples. Planeje entradas, saídas e casos de erro antes de codar.',
    codeExample: `def adicionar_nota(notas: list[str], texto: str) -> list[str]:\n    limpo = texto.strip()\n    if not limpo:\n        return notas\n    return [*notas, limpo]`,
    keyPoints: [
      'Separe lógica pura da interface ou entrada do usuário.',
      'Comece pequeno e valide cada etapa antes de expandir.',
    ],
    activity: {
      prompt: 'Qual prática facilita a manutenção de um mini-projeto Python?',
      options: [
        'Colocar todo o código em uma única função gigante',
        'Separar regras de negócio em funções pequenas e reutilizáveis',
        'Misturar nomes em idiomas e padrões aleatórios',
        'Ignorar validação de entradas vazias',
      ],
      correctIndex: 1,
      explanation: 'Funções pequenas e coesas tornam o projeto fácil de testar e evoluir.',
    },
  },
};
