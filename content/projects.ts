export type Note = {
  id: string
  title: string
  /** relato honesto, em primeira pessoa — aparência de post-mortem real */
  body: string
}

export type EngineeringNote = {
  title: string
  /** o "porquê" da decisão, em linguagem humana */
  why: string
}

export type Project = {
  slug: string
  name: string
  /** eyebrow em mono: o papel do projeto */
  role: string
  /** uma frase do problema resolvido */
  problem: string
  stack: string[]
  status?: string
  repo?: string
  featured?: boolean
  notes?: Note[]
  engineering?: EngineeringNote[]
}

/* Texto do próprio Gabriel — dificuldades reais, sem verniz corporativo. */
const barbosaNotes: Note[] = [
  {
    id: "01",
    title: "agenda e colisão de horários",
    body: "tive dificuldades em montar a agenda dos barbeiros de forma que os horários fossem organizados sem permitir colisões entre agendamentos.",
  },
  {
    id: "02",
    title: "dashboard financeiro",
    body: "também tive certa dificuldade para estruturar o dashboard financeiro. a solução atual é funcional, mas reconheço que essa é uma parte que pretendo atualizar e aprimorar futuramente.",
  },
  {
    id: "03",
    title: "entender as necessidades do cliente",
    body: "entender exatamente o que o cliente queria foi um dos desafios do projeto. mesmo assim, consegui transformar os requisitos recebidos em um sistema funcional e alinhado ao que foi solicitado.",
  },
]

/* Decisões técnicas do Barbosa, resumidas para recrutador — o porquê primeiro.
 * Baseado no README do repositório (github.com/gabrielvizoni/Barbosa). */
const barbosaEngineering: EngineeringNote[] = [
  {
    title: "dois clientes, o mesmo horário",
    why: "duas pessoas podem confirmar o mesmo horário quase no mesmo segundo. em vez de confiar numa checagem feita antes de salvar, deixei o banco decidir: a gravação acontece dentro de uma transação e um índice único barra a duplicata. quem perdeu a corrida recebe “escolha outro horário”, não um erro.",
  },
  {
    title: "limite de tentativas sem serviço externo",
    why: "login e agendamento público têm limite de tentativas. em vez de subir um Redis, o controle é uma tabela no próprio SQLite — cada tentativa é uma linha e a janela de tempo decide o resto. uma peça a menos para manter.",
  },
  {
    title: "upload conferido pelo conteúdo, não pelo nome",
    why: "o servidor lê os primeiros bytes do arquivo para confirmar que é mesmo uma imagem. um arquivo perigoso renomeado para .png não passa, mesmo que o navegador insista que é imagem.",
  },
  {
    title: "autenticação escrita à mão",
    why: "sem biblioteca de auth. senha guardada com hash forte, cookie de sessão assinado que carrega a própria validade — não é um id que depende de consultar o banco a cada requisição. menos dependência para auditar, e eu entendo cada linha.",
  },
]

export const projects: Project[] = [
  {
    slug: "barbosa",
    name: "The Barbosa",
    role: "plataforma de agendamento para barbearia · full-stack",
    problem:
      "agendamento público (poucos cliques, só nome e WhatsApp) + painel completo do dono: agenda, equipe, serviços, preços e financeiro. construído sozinho, do banco de dados à interface.",
    stack: [
      "next.js 14 (app router)",
      "react 18",
      "better-sqlite3",
      "auth própria",
    ],
    status: "em desenvolvimento, com uso em produção por um cliente real",
    repo: "https://github.com/gabrielvizoni/Barbosa",
    featured: true,
    notes: barbosaNotes,
    engineering: barbosaEngineering,
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export const barbosa = projects[0]
