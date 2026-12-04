/*
 * Conteúdo editável da apresentação.
 * Preencha apenas os textos entre aspas. Campo vazio ("") aparece como "[ ]".
 * Não mexa em "id" nem nos nomes dos campos.
 */
window.CONTEUDO = {
  capa: { integrantes: "", turma: "" },

  grupos: [
    { nome: "Família", pesquisadoPor: "", palavras: ["irma", "pai", "familia", "prima"] },
    { nome: "Qualidades", pesquisadoPor: "", palavras: ["bonito", "legal", "baixo", "inteligente"] },
    { nome: "Sentimentos e ações", pesquisadoPor: "", palavras: ["triste", "trabalhar", "gostar", "amar"] },
    { nome: "Perguntas", pesquisadoPor: "", palavras: ["como", "qual", "onde", "porque"] },
    { nome: "Tempo e ligações", pesquisadoPor: "", palavras: ["semana", "ferias", "tambem", "mas"] }
  ],

  /*
   * youtube.id: código do vídeo do YouTube (se vazio, usa videos/<id>-youtube.mp4)
   * youtube.inicio / youtube.fim: segundos (fim 0 = até o final)
   * sentido: só é exibido em baixo, legal, como e porque
   */
  palavras: [
    { id: "irma", titulo: "Irmã", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "pai", titulo: "Pai", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "familia", titulo: "Família", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "prima", titulo: "Prima", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },

    { id: "bonito", titulo: "Bonito", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "legal", titulo: "Legal", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "baixo", titulo: "Baixo", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "inteligente", titulo: "Inteligente", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },

    { id: "triste", titulo: "Triste", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "trabalhar", titulo: "Trabalhar", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "gostar", titulo: "Gostar", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "amar", titulo: "Amar", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },

    { id: "como", titulo: "Como", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "qual", titulo: "Qual", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "onde", titulo: "Onde", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "porque", titulo: "Porque", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },

    { id: "semana", titulo: "Semana", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "ferias", titulo: "Férias", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "tambem", titulo: "Também", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } },
    { id: "mas", titulo: "Mas", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { maos: "", movimento: "", expressao: "", salaDeAula: "", conclusao: "" } }
  ],

  frases: [
    { id: "frase-1", texto: "Bom dia, como você está?", observacoes: "" },
    { id: "frase-2", texto: "Eu estudo Redes de Computadores.", observacoes: "" },
    { id: "frase-3", texto: "Preciso acessar a internet.", observacoes: "" },
    { id: "frase-4", texto: "O computador está lento.", observacoes: "" },
    { id: "frase-5", texto: "O técnico configurou a rede da escola.", observacoes: "" }
  ],

  avaliacao: [
    { criterio: "Usabilidade", observar: "É fácil utilizar o aplicativo e localizar as funções?", nota: "", justificativa: "" },
    { criterio: "Acessibilidade", observar: "É fácil visualizar e interagir?", nota: "", justificativa: "" },
    { criterio: "Desempenho", observar: "O aplicativo responde rapidamente e funciona de forma estável?", nota: "", justificativa: "" },
    { criterio: "Qualidade da sinalização", observar: "Os movimentos e as expressões faciais são claros?", nota: "", justificativa: "" },
    { criterio: "Adequação linguística", observar: "Os sinais correspondem ao conteúdo e ao contexto?", nota: "", justificativa: "" },
    { criterio: "Recursos disponíveis", observar: "É possível repetir, controlar a apresentação e consultar sinais?", nota: "", justificativa: "" }
  ],

  melhorias: [
    { problema: "", solucao: "", beneficio: "" },
    { problema: "", solucao: "", beneficio: "" },
    { problema: "", solucao: "", beneficio: "" }
  ],

  conclusao: "",

  /* Além destas, os canais e links preenchidos em "palavras" entram automaticamente. */
  referencias: [
    { canal: "", link: "" }
  ]
};
