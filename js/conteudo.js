/*
 * Conteúdo editável da apresentação.
 * Preencha apenas os textos entre aspas. Campo vazio ("") aparece como "[ ]".
 * Não mexa em "id" nem nos nomes dos campos.
 */
window.CONTEUDO = {
  capa: {
    integrantes: "William Vilhena, Willian Costa, Mayron Amorim, Salomão Brito e Vinicius França",
    turma: "Redes de Computadores — Profa. Erika Ramos Figueiredo"
  },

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
    { id: "frase-1", texto: "Bom dia, o cabo de rede está conectado?" },
    { id: "frase-2", texto: "Eu estudo Redes de Computadores." },
    { id: "frase-3", texto: "Preciso acessar a internet." },
    { id: "frase-4", texto: "O computador está lento." },
    { id: "frase-5", texto: "O técnico configurou a rede da escola." }
  ],

  /* Critérios com as descrições oficiais do PDF da atividade (R7) */
  avaliacao: [
    { criterio: "Usabilidade", observar: "Facilidade de navegação e localização das funções.", nota: "4", justificativa: "Boa, fácil de navegar e localizar as funções." },
    { criterio: "Acessibilidade", observar: "Clareza visual, legibilidade e facilidade de interação.", nota: "4", justificativa: "Boa, fácil de entender e interagir." },
    { criterio: "Desempenho", observar: "Tempo de resposta, carregamento e estabilidade.", nota: "5", justificativa: "Aplicativo leve, com bom tempo de resposta." },
    { criterio: "Qualidade da sinalização", observar: "Clareza dos movimentos, expressões faciais e execução dos sinais.", nota: "4", justificativa: "Sinalização boa, mas alguns movimentos rápidos são difíceis de acompanhar." },
    { criterio: "Adequação linguística", observar: "Correspondência entre o conteúdo pesquisado e a sinalização apresentada.", nota: "3", justificativa: "Há muitas diferenças entre os sinais do aplicativo e como são ensinados no YouTube." },
    { criterio: "Recursos disponíveis", observar: "Possibilidade de visualizar novamente, controlar a apresentação e consultar sinais.", nota: "2", justificativa: "Possui limite de uso sem o plano pago, o que limita muito a usabilidade." }
  ],

  /* 3 oportunidades de melhoria com justificativa e solução viável (R8) */
  melhorias: [
    {
      problema: "Limite de uso sem o plano pago.",
      justificativa: "Nos testes, o limite de uso na versão gratuita restringiu muito a usabilidade e a consulta contínua de sinais.",
      solucao: "Ampliar o limite de uso gratuito ou oferecer acesso educacional para estudantes e uso básico.",
      beneficio: "Melhor usabilidade e acesso contínuo para estudo e comunicação sem bloqueios frequentes."
    },
    {
      problema: "Alguns movimentos rápidos são difíceis de acompanhar.",
      justificativa: "Na análise dos sinais, a velocidade de execução em alguns movimentos dificultou a visualização clara do sinal.",
      solucao: "Destacar melhor o controle de velocidade reduzida (ex.: 0,5x e 0,75x) e permitir repetição automática em velocidade mais lenta.",
      beneficio: "Facilita o aprendizado e a compreensão dos parâmetros do sinal por iniciantes."
    },
    {
      problema: "Diferenças frequentes entre os sinais do aplicativo e os ensinados no YouTube.",
      justificativa: "Na comparação dos 20 sinais, houve muitas diferenças entre a execução do aplicativo e os vídeos do YouTube.",
      solucao: "Exibir variações regionais/sinônimos do mesmo conceito ou indicar quando há mais de uma forma de sinalizar.",
      beneficio: "Maior adequação linguística e menos confusão para quem compara o aplicativo com outras fontes."
    }
  ],

  conclusao: "A comparação dos 20 sinais e das 5 frases mostrou muitas diferenças entre a sinalização do Hand Talk e os vídeos do YouTube, evidenciando a variação linguística na Libras. Como recurso de acessibilidade, o aplicativo é leve, tem bom tempo de resposta e oferece boa usabilidade e clareza visual, embora alguns movimentos rápidos dificultem o acompanhamento e o limite de uso sem o plano pago restrinja a experiência. Assim, o app funciona bem como apoio inicial, podendo evoluir com controle de velocidade mais evidente, indicação de variações de sinais e maior acesso gratuito.",

  /* Além destas, os canais e links preenchidos em "palavras" entram automaticamente. */
  referencias: [
    { canal: "Hand Talk (aplicativo oficial)", link: "https://www.handtalk.me/br" },
    { canal: "INES — Instituto Nacional de Educação de Surdos", link: "https://www.gov.br/ines" },
    { canal: "Academia de Libras (YouTube)", link: "https://www.youtube.com/@AcademiadeLibras" },
    { canal: "Canal Libras BR (YouTube)", link: "https://www.youtube.com/@canallibrasbr" }
  ]
};
