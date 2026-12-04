/*
 * Conteúdo editável da apresentação.
 * Preencha apenas os textos entre aspas. Campo vazio ("") aparece como "[ ]".
 * Não mexa em "id" nem nos nomes dos campos.
 */
window.CONTEUDO = {
  capa: { integrantes: "", turma: "" },

  /* 5 categorias oficiais do PDF (4 sinais por integrante) */
  grupos: [
    { nome: "Família", pesquisadoPor: "", palavras: ["irma", "pai", "familia", "prima"] },
    { nome: "Adjetivos", pesquisadoPor: "", palavras: ["bonito", "legal", "baixo", "inteligente"] },
    { nome: "Verbos", pesquisadoPor: "", palavras: ["trabalhar", "gostar", "amar", "estudar"] },
    { nome: "Calendário", pesquisadoPor: "", palavras: ["semana", "hoje", "amanha", "ontem"] },
    { nome: "Substantivos", pesquisadoPor: "", palavras: ["computador", "internet", "celular", "escola"] }
  ],

  /*
   * youtube.id: código do vídeo do YouTube (se vazio, usa videos/<id>-youtube.mp4)
   * youtube.inicio / youtube.fim: segundos (fim 0 = até o final)
   * sentido: exibido em palavras com mais de um sentido (legal, baixo)
   * notas: formasDiferentes (R6a), 5 parâmetros (R6b), adequacaoContexto (R6c), salaDeAula (R5), conclusao
   */
  palavras: [
    { id: "irma", titulo: "Irmã", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "pai", titulo: "Pai", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "familia", titulo: "Família", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "prima", titulo: "Prima", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },

    { id: "bonito", titulo: "Bonito", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "legal", titulo: "Legal", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "baixo", titulo: "Baixo", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "inteligente", titulo: "Inteligente", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },

    { id: "trabalhar", titulo: "Trabalhar", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "gostar", titulo: "Gostar", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "amar", titulo: "Amar", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "estudar", titulo: "Estudar", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },

    { id: "semana", titulo: "Semana", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "hoje", titulo: "Hoje", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "amanha", titulo: "Amanhã", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "ontem", titulo: "Ontem", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },

    { id: "computador", titulo: "Computador", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "internet", titulo: "Internet", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "celular", titulo: "Celular", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } },
    { id: "escola", titulo: "Escola", sentido: "", youtube: { id: "", inicio: 0, fim: 0, canal: "", link: "" }, notas: { formasDiferentes: "", configuracaoMao: "", localArticulacao: "", movimento: "", orientacaoPalma: "", expressao: "", adequacaoContexto: "", salaDeAula: "", conclusao: "" } }
  ],

  frases: [
    { id: "frase-1", texto: "Bom dia, o cabo de rede está conectado?", resultado: "", observacoes: "" },
    { id: "frase-2", texto: "Eu estudo Redes de Computadores.", resultado: "", observacoes: "" },
    { id: "frase-3", texto: "Preciso acessar a internet.", resultado: "", observacoes: "" },
    { id: "frase-4", texto: "O computador está lento.", resultado: "", observacoes: "" },
    { id: "frase-5", texto: "O técnico configurou a rede da escola.", resultado: "", observacoes: "" }
  ],

  /* Slide de demonstração das funcionalidades analisadas do Hand Talk (R9) */
  demonstracao: {
    navegacao: "",
    acessibilidadeVisual: "",
    repeticao: "",
    controleApresentacao: "",
    consultaSinais: ""
  },

  /* Critérios com as descrições oficiais do PDF da atividade (R7) */
  avaliacao: [
    { criterio: "Usabilidade", observar: "Facilidade de navegação e localização das funções.", nota: "", justificativa: "" },
    { criterio: "Acessibilidade", observar: "Clareza visual, legibilidade e facilidade de interação.", nota: "", justificativa: "" },
    { criterio: "Desempenho", observar: "Tempo de resposta, carregamento e estabilidade.", nota: "", justificativa: "" },
    { criterio: "Qualidade da sinalização", observar: "Clareza dos movimentos, expressões faciais e execução dos sinais.", nota: "", justificativa: "" },
    { criterio: "Adequação linguística", observar: "Correspondência entre o conteúdo pesquisado e a sinalização apresentada.", nota: "", justificativa: "" },
    { criterio: "Recursos disponíveis", observar: "Possibilidade de visualizar novamente, controlar a apresentação e consultar sinais.", nota: "", justificativa: "" }
  ],

  /* 3 oportunidades de melhoria com justificativa e solução viável (R8) */
  melhorias: [
    { problema: "", justificativa: "", solucao: "", beneficio: "" },
    { problema: "", justificativa: "", solucao: "", beneficio: "" },
    { problema: "", justificativa: "", solucao: "", beneficio: "" }
  ],

  conclusao: "",

  /* Além destas, os canais e links preenchidos em "palavras" entram automaticamente. */
  referencias: [
    { canal: "", link: "" }
  ]
};
