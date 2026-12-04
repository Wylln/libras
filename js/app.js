(function () {
  "use strict";

  var C = window.CONTEUDO || {};
  var TOTAL = 34;
  var VAZIO = "[ ]";
  var SENTIDO_IDS = ["baixo", "legal"];

  /* ---------- utilidades ---------- */
  function el(tag, cls, texto) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (texto !== undefined && texto !== null) n.textContent = texto;
    return n;
  }
  function limpo(v) {
    if (v === undefined || v === null) return "";
    var s = String(v);
    return s.trim() === "" ? "" : s;
  }
  function valor(v, reserva) {
    var s = limpo(v);
    return el("span", s ? "val" : "val vazio", s || reserva || VAZIO);
  }
  function campo(rotulo, v, reserva) {
    var d = el("div", "campo");
    d.appendChild(el("span", "rot", rotulo + ": "));
    d.appendChild(valor(v, reserva));
    return d;
  }
  function urlSegura(s) {
    try {
      var u = new URL(s);
      return /^https?:$/.test(u.protocol) ? u.href : "";
    } catch (e) { return ""; }
  }
  function linkOuTexto(s) {
    var seguro = urlSegura(limpo(s));
    if (seguro) {
      var a = el("a", "", limpo(s));
      a.href = seguro;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      return a;
    }
    return valor(s);
  }

  /* ---------- vídeos ---------- */
  function marcarSemVideo(box, arquivo, textoExtra) {
    box.textContent = "";
    box.classList.add("sem-video");
    box.appendChild(el("div", "placeholder", "Vídeo ainda não adicionado: " + arquivo + (textoExtra ? " " + textoExtra : "")));
  }
  function aplicarVelocidade(slide, v) {
    var r = parseFloat(slide.dataset.taxa || "1");
    v.playbackRate = r;
    v.defaultPlaybackRate = r;
  }
  function montarVideo(slide, box, arquivo, rotulo, aoTerminar, textoExtra) {
    var v = document.createElement("video");
    v.controls = true;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.preload = "metadata";
    v.setAttribute("aria-label", rotulo);
    v.addEventListener("error", function () {
      marcarSemVideo(box, arquivo, textoExtra);
      if (aoTerminar) aoTerminar(false);
    });
    v.addEventListener("loadedmetadata", function () {
      aplicarVelocidade(slide, v);
      if (aoTerminar) aoTerminar(true);
    });
    box.appendChild(v);
    v.src = "videos/" + arquivo;
  }
  function midia(rotulo) {
    var fig = el("figure", "midia");
    fig.appendChild(el("figcaption", "", rotulo));
    var box = el("div", "caixa-video");
    fig.appendChild(box);
    return { fig: fig, box: box };
  }
  function videosLocais(slide) {
    return Array.prototype.slice.call(slide.querySelectorAll("video"));
  }

  function controles(slide, comSync) {
    var c = el("div", "controles");
    c.setAttribute("role", "group");
    c.setAttribute("aria-label", "Controles de reprodução");
    if (comSync) {
      var b = el("button", "", "Reproduzir os dois juntos");
      b.type = "button";
      b.setAttribute("aria-label", "Reproduzir os dois vídeos juntos");
      b.addEventListener("click", function () {
        var vs = videosLocais(slide);
        if (!vs.length) return;
        var tocando = vs.every(function (v) { return !v.paused; });
        if (tocando) {
          vs.forEach(function (v) { v.pause(); });
        } else {
          vs.forEach(function (v) { v.pause(); try { v.currentTime = 0; } catch (e) {} });
          vs.forEach(function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); });
        }
      });
      c.appendChild(b);
    }
    c.appendChild(el("span", "rot", "Velocidade:"));
    [["0,5x", 0.5], ["0,75x", 0.75], ["1x", 1]].forEach(function (par) {
      var bt = el("button", "sec", par[0]);
      bt.type = "button";
      bt.setAttribute("aria-label", "Velocidade " + par[0]);
      bt.setAttribute("aria-pressed", par[1] === 1 ? "true" : "false");
      bt.dataset.taxa = String(par[1]);
      bt.addEventListener("click", function () {
        slide.dataset.taxa = String(par[1]);
        videosLocais(slide).forEach(function (v) { aplicarVelocidade(slide, v); });
        Array.prototype.forEach.call(c.querySelectorAll("button.sec"), function (o) {
          o.setAttribute("aria-pressed", o === bt ? "true" : "false");
        });
      });
      c.appendChild(bt);
    });
    return c;
  }

  /* ---------- slides ---------- */
  function base(cls) {
    var s = el("section", "slide" + (cls ? " " + cls : ""));
    return s;
  }
  function topo(titulo, n, extra, cls) {
    var t = el("header", "topo");
    t.appendChild(el("h1", cls || "", titulo));
    if (extra) t.appendChild(extra);
    t.appendChild(el("div", "contador", "Slide " + n + " de " + TOTAL));
    return t;
  }

  function slideCapa() {
    var s = base("capa");
    s.appendChild(el("h1", "", "Análise linguística e tecnológica do aplicativo Hand Talk"));
    s.appendChild(el("p", "subtitulo", "Variação linguística em Libras: Hand Talk, YouTube e sala de aula"));
    var c = el("div", "campos");
    var capa = C.capa || {};
    var d1 = el("div", "campo"); d1.appendChild(valor(capa.integrantes, "[nomes do grupo]"));
    var d2 = el("div", "campo"); d2.appendChild(valor(capa.turma, "[turma/professor]"));
    c.appendChild(d1); c.appendChild(d2);
    s.appendChild(c);
    return s;
  }

  function slideObjetivo(n) {
    var s = base("objetivo");
    s.appendChild(topo("Objetivo e método", n));
    s.appendChild(el("p", "texto-grande", "Investigar a utilização do Hand Talk como recurso de acessibilidade comunicacional, analisando 20 sinais em Libras (distribuídos entre família, adjetivos, verbos, calendário e substantivos) e 5 frases, comparando o aplicativo com o material de sala e vídeos do YouTube, avaliando funcionalidades e propondo 3 oportunidades de melhoria."));
    return s;
  }

  function slidePalavra(p, grupo, n) {
    var s = base("palavra");
    s.dataset.taxa = "1";
    var et = el("div", "etiqueta");
    et.appendChild(el("span", "", grupo.nome));
    var pq = el("span", "campo");
    pq.style.fontSize = "inherit";
    pq.appendChild(el("span", "", "Pesquisado por: "));
    pq.appendChild(valor(grupo.pesquisadoPor));
    et.appendChild(pq);
    s.appendChild(topo(p.titulo, n, et));

    var corpo = el("div", "corpo");
    var ht = midia("Hand Talk");
    var yt = midia("YouTube");
    var sala = midia("Sala de aula");
    sala.fig.hidden = true;
    corpo.appendChild(ht.fig);
    corpo.appendChild(yt.fig);
    corpo.appendChild(sala.fig);

    var y = p.youtube || {};
    var fonte = el("div", "fonte");
    fonte.appendChild(campo("Canal", y.canal));
    var lk = el("div", "campo");
    lk.appendChild(el("span", "rot", "Link: "));
    lk.appendChild(linkOuTexto(y.link));
    fonte.appendChild(lk);
    yt.fig.appendChild(fonte);
    [ht.fig, sala.fig].forEach(function (f) {
      var esp = el("div", "fonte reserva");
      esp.setAttribute("aria-hidden", "true");
      f.appendChild(esp);
    });

    var notas = el("div", "notas notas-palavra");
    notas.appendChild(el("h2", "", "Anotação do grupo"));
    var nt = p.notas || {};
    if (SENTIDO_IDS.indexOf(p.id) !== -1) notas.appendChild(campo("Sentido pesquisado", p.sentido));
    notas.appendChild(campo("Formas diferentes (mesmo conceito)", nt.formasDiferentes));
    notas.appendChild(campo("Configuração de mão", nt.configuracaoMao));
    notas.appendChild(campo("Local de articulação", nt.localArticulacao));
    notas.appendChild(campo("Movimento", nt.movimento));
    notas.appendChild(campo("Orientação da palma", nt.orientacaoPalma));
    notas.appendChild(campo("Expressão facial/corporal", nt.expressao));
    notas.appendChild(campo("Adequação ao contexto", nt.adequacaoContexto));
    notas.appendChild(campo("Sala de aula (como o professor ensinou)", nt.salaDeAula));
    notas.appendChild(campo("Conclusão", nt.conclusao));
    corpo.appendChild(notas);
    s.appendChild(corpo);
    s.appendChild(controles(s, true));

    var ytIframe = null;
    var ytSrc = "";
    s._iniciar = function () {
      montarVideo(s, ht.box, p.id + "-handtalk.mp4", "Vídeo Hand Talk: " + p.titulo);
      var idYt = limpo(y.id);
      if (idYt) {
        ytIframe = document.createElement("iframe");
        ytIframe.title = "Vídeo do YouTube: " + p.titulo;
        ytIframe.setAttribute("aria-label", "Vídeo do YouTube: " + p.titulo);
        ytIframe.allowFullscreen = true;
        ytIframe.setAttribute("allow", "encrypted-media; picture-in-picture; fullscreen");
        ytIframe.referrerPolicy = "strict-origin-when-cross-origin";
        var q = [];
        var ini = parseInt(y.inicio, 10) || 0, fim = parseInt(y.fim, 10) || 0;
        if (ini > 0) q.push("start=" + ini);
        if (fim > 0) q.push("end=" + fim);
        ytSrc = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(idYt) + (q.length ? "?" + q.join("&") : "");
        yt.box.appendChild(ytIframe);
      } else {
        montarVideo(s, yt.box, p.id + "-youtube.mp4", "Vídeo YouTube: " + p.titulo);
      }
      var arqSala = p.id + "-sala.mp4";
      var temTexto = !!limpo(nt.salaDeAula);
      if (temTexto) {
        sala.fig.hidden = false;
        corpo.classList.add("tem-sala");
      }
      montarVideo(s, sala.box, arqSala, "Vídeo sala de aula: " + p.titulo, function (ok) {
        if (ok) {
          sala.fig.hidden = false;
          corpo.classList.add("tem-sala");
        } else if (!temTexto) {
          sala.fig.hidden = true;
          corpo.classList.remove("tem-sala");
        }
      });
    };
    s._ativar = function () { if (ytIframe && !ytIframe.getAttribute("src")) ytIframe.src = ytSrc; };
    s._desativar = function () { if (ytIframe) ytIframe.removeAttribute("src"); };
    return s;
  }

  function slideFrase(f, i, n) {
    var s = base("frase");
    s.dataset.taxa = "1";
    s.appendChild(topo(f.texto, n, el("div", "etiqueta", "Frase " + (i + 1)), "frase-titulo"));
    var corpo = el("div", "corpo frase");
    var ht = midia("Hand Talk");
    corpo.appendChild(ht.fig);
    var obs = el("div", "notas obs");
    obs.appendChild(campo("Resultado no Hand Talk", f.resultado));
    obs.appendChild(campo("Adequação ao contexto / Observações", f.observacoes));
    corpo.appendChild(obs);
    s.appendChild(corpo);
    s.appendChild(controles(s, false));
    s._iniciar = function () {
      montarVideo(s, ht.box, f.id + "-handtalk.mp4", "Vídeo Hand Talk: " + f.texto);
    };
    return s;
  }

  function slideDemonstracao(n) {
    var s = base("demonstracao");
    s.dataset.taxa = "1";
    s.appendChild(topo("Demonstração das funcionalidades do Hand Talk", n, null, "frase-titulo"));
    var corpo = el("div", "corpo frase");
    var dm = midia("Aplicativo Hand Talk");
    corpo.appendChild(dm.fig);
    var lista = el("div", "notas demo-lista");
    lista.appendChild(el("h2", "", "Funcionalidades analisadas"));
    var d = C.demonstracao || {};
    lista.appendChild(campo("Navegação e localização das funções", d.navegacao));
    lista.appendChild(campo("Clareza visual, legibilidade e interação", d.acessibilidadeVisual));
    lista.appendChild(campo("Visualizar novamente (repetição)", d.repeticao));
    lista.appendChild(campo("Controle da apresentação", d.controleApresentacao));
    lista.appendChild(campo("Consulta de sinais", d.consultaSinais));
    corpo.appendChild(lista);
    s.appendChild(corpo);
    s.appendChild(controles(s, false));
    s._iniciar = function () {
      montarVideo(s, dm.box, "demo-app.mp4", "Vídeo de demonstração das funcionalidades do Hand Talk", null, "(ou demonstração ao vivo no aplicativo)");
    };
    return s;
  }

  function slideAvaliacao(n) {
    var s = base("avaliacao");
    s.appendChild(topo("Avaliação do aplicativo", n));
    var caixa = el("div", "tabela-caixa");
    var t = document.createElement("table");
    var cg = document.createElement("colgroup");
    ["c1", "c2", "c3", "c4"].forEach(function (c) { cg.appendChild(el("col", c)); });
    t.appendChild(cg);
    var th = document.createElement("thead");
    var trh = document.createElement("tr");
    ["Critério", "O que observar", "Nota (1 a 5)", "Justificativa com exemplos"].forEach(function (h) {
      var c = el("th", "", h); c.scope = "col"; trh.appendChild(c);
    });
    th.appendChild(trh); t.appendChild(th);
    var tb = document.createElement("tbody");
    (C.avaliacao || []).forEach(function (a) {
      var tr = document.createElement("tr");
      var c1 = el("td", "criterio", a.criterio); c1.dataset.rotulo = "Critério";
      var c2 = el("td", "", a.observar); c2.dataset.rotulo = "O que observar";
      var c3 = document.createElement("td"); c3.dataset.rotulo = "Nota (1 a 5)"; c3.appendChild(valor(a.nota));
      var c4 = document.createElement("td"); c4.dataset.rotulo = "Justificativa com exemplos"; c4.appendChild(valor(a.justificativa));
      tr.appendChild(c1); tr.appendChild(c2); tr.appendChild(c3); tr.appendChild(c4);
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    caixa.appendChild(t);
    s.appendChild(caixa);
    return s;
  }

  function slideMelhoria(m, i, n) {
    var s = base("melhoria");
    s.appendChild(topo("Melhoria " + (i + 1), n));
    var bl = el("div", "blocos");
    [
      ["Problema observado", m.problema],
      ["Justificativa (exemplos dos testes)", m.justificativa],
      ["Solução proposta (viável)", m.solucao],
      ["Benefício esperado", m.beneficio]
    ].forEach(function (par) {
      var b = el("div", "bloco");
      b.appendChild(campo(par[0], par[1]));
      bl.appendChild(b);
    });
    s.appendChild(bl);
    return s;
  }

  function slideConclusao(n) {
    var s = base("conclusao");
    s.appendChild(topo("Conclusão", n));
    var cx = el("div", "caixa-conclusao");
    var txt = limpo(C.conclusao);
    cx.appendChild(el("span", txt ? "" : "vazio", txt || "[O que o grupo concluiu sobre as variações linguísticas, as funcionalidades do Hand Talk e a acessibilidade comunicacional]"));
    s.appendChild(cx);
    return s;
  }

  function listaReferencias() {
    var vistos = {}, lista = [];
    function add(canal, link) {
      var c = limpo(canal), l = limpo(link);
      if (!c && !l) return;
      var k = c + "|" + l;
      if (vistos[k]) return;
      vistos[k] = true;
      lista.push({ canal: c, link: l });
    }
    (C.palavras || []).forEach(function (p) { if (p.youtube) add(p.youtube.canal, p.youtube.link); });
    (C.referencias || []).forEach(function (r) { add(r.canal, r.link); });
    return lista;
  }

  function slideReferencias(n) {
    var s = base("referencias");
    s.appendChild(topo("Referências e agradecimento", n));
    var refs = el("div", "refs");
    var lista = listaReferencias();
    if (!lista.length) {
      refs.appendChild(el("div", "item vazio", VAZIO));
    } else {
      lista.forEach(function (r) {
        var it = el("div", "item");
        if (r.canal) it.appendChild(el("span", "", r.canal));
        if (r.canal && r.link) it.appendChild(document.createTextNode(" - "));
        if (r.link) it.appendChild(linkOuTexto(r.link));
        refs.appendChild(it);
      });
    }
    s.appendChild(refs);
    s.appendChild(el("p", "obrigado", "Obrigado"));
    return s;
  }

  /* ---------- montagem ---------- */
  var palco = document.getElementById("palco");
  var slides = [];   /* {el, titulo, secao, grupo} */

  function registrar(elemento, titulo, secao, grupo) {
    slides.push({ el: elemento, titulo: titulo, secao: secao, grupo: grupo || null });
    palco.appendChild(elemento);
  }

  function construir() {
    var n = 1;
    registrar(slideCapa(), "Capa", "Abertura"); n++;
    registrar(slideObjetivo(n), "Objetivo e método", "Abertura"); n++;

    var porId = {};
    (C.palavras || []).forEach(function (p) { porId[p.id] = p; });
    (C.grupos || []).forEach(function (g) {
      g.palavras.forEach(function (id) {
        var p = porId[id];
        if (!p) return;
        registrar(slidePalavra(p, g, n), p.titulo, "Palavras", g); n++;
      });
    });
    (C.frases || []).forEach(function (f, i) {
      registrar(slideFrase(f, i, n), f.texto, "Frases"); n++;
    });
    registrar(slideDemonstracao(n), "Demonstração das funcionalidades", "Avaliação do aplicativo"); n++;
    registrar(slideAvaliacao(n), "Avaliação do aplicativo", "Avaliação do aplicativo"); n++;
    (C.melhorias || []).forEach(function (m, i) {
      registrar(slideMelhoria(m, i, n), "Melhoria " + (i + 1), "Melhorias"); n++;
    });
    registrar(slideConclusao(n), "Conclusão", "Conclusão"); n++;
    registrar(slideReferencias(n), "Referências e agradecimento", "Conclusão"); n++;
    if (slides.length !== TOTAL && window.console) console.warn("Total de slides inesperado: " + slides.length);
  }

  /* ---------- navegação ---------- */
  var atual = -1;
  var barra = document.getElementById("progresso-barra");
  var barraEl = document.getElementById("progresso");
  var anuncio = document.getElementById("anuncio");

  function ir(n) {
    n = Math.max(1, Math.min(slides.length, n));
    if (n === atual + 1) return;
    if (atual >= 0) {
      var ant = slides[atual].el;
      ant.classList.remove("ativo");
      videosLocais(ant).forEach(function (v) { v.pause(); });
      if (ant._desativar) ant._desativar();
    }
    atual = n - 1;
    var s = slides[atual].el;
    if (s._iniciar && !s._pronto) { s._pronto = true; s._iniciar(); }
    s.classList.add("ativo");
    if (s._ativar) s._ativar();
    barra.style.width = (n / slides.length * 100) + "%";
    barraEl.setAttribute("aria-valuenow", String(n));
    anuncio.textContent = "Slide " + n + " de " + slides.length + ": " + slides[atual].titulo;
    if (location.hash !== "#" + n) location.hash = "#" + n;
    window.scrollTo(0, 0);
    marcarSumario();
  }

  function doHash() {
    var m = /^#(\d+)$/.exec(location.hash);
    var n = m ? parseInt(m[1], 10) : 1;
    if (n < 1 || n > slides.length) n = 1;
    ir(n);
    if (!m || location.hash !== "#" + n) location.hash = "#" + n;
  }

  /* ---------- sumário ---------- */
  var sumario = document.getElementById("sumario");
  var sumLista = document.getElementById("sumario-lista");
  var focoAntes = null;

  function construirSumario() {
    var blocos = [];
    var ultimo = null;
    slides.forEach(function (s, i) {
      var chave = s.grupo ? "g:" + s.grupo.nome : "s:" + s.secao;
      if (!ultimo || ultimo.chave !== chave) {
        ultimo = { chave: chave, grupo: s.grupo, secao: s.secao, itens: [] };
        blocos.push(ultimo);
      }
      ultimo.itens.push({ n: i + 1, titulo: s.titulo });
    });
    blocos.forEach(function (b) {
      var h = el("h3");
      if (b.grupo) {
        h.appendChild(document.createTextNode(b.grupo.nome + " - Pesquisado por: "));
        h.appendChild(valor(b.grupo.pesquisadoPor));
      } else {
        h.textContent = b.secao;
      }
      sumLista.appendChild(h);
      var ul = document.createElement("ul");
      b.itens.forEach(function (it) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + it.n;
        a.dataset.n = String(it.n);
        a.appendChild(el("span", "n", String(it.n)));
        a.appendChild(document.createTextNode(it.titulo));
        a.addEventListener("click", function () { fecharSumario(true); });
        li.appendChild(a); ul.appendChild(li);
      });
      sumLista.appendChild(ul);
    });
  }
  function marcarSumario() {
    Array.prototype.forEach.call(sumLista.querySelectorAll("a"), function (a) {
      if (parseInt(a.dataset.n, 10) === atual + 1) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  function abrirSumario() {
    focoAntes = document.activeElement;
    sumario.hidden = false;
    var cur = sumLista.querySelector('a[aria-current="true"]');
    (cur || document.getElementById("btn-fechar-sumario")).focus();
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "center" });
  }
  function fecharSumario(semFoco) {
    if (sumario.hidden) return;
    sumario.hidden = true;
    if (!semFoco && focoAntes && focoAntes.focus) focoAntes.focus();
  }

  function telaCheia() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  }

  /* ---------- escala do palco ---------- */
  var viewport = document.getElementById("viewport");
  var nav = document.getElementById("nav");
  function escalar() {
    var estreito = window.innerWidth < 800;
    document.body.classList.toggle("estreito", estreito);
    if (estreito) {
      palco.style.removeProperty("--escala");
      return;
    }
    var h = window.innerHeight - nav.offsetHeight - 6;
    var e = Math.min(window.innerWidth / 1920, h / 1080);
    palco.style.setProperty("--escala", String(e));
  }

  /* ---------- eventos ---------- */
  document.getElementById("btn-anterior").addEventListener("click", function () { ir(atual); });
  document.getElementById("btn-proximo").addEventListener("click", function () { ir(atual + 2); });
  document.getElementById("btn-sumario").addEventListener("click", abrirSumario);
  document.getElementById("btn-fechar-sumario").addEventListener("click", function () { fecharSumario(); });
  document.getElementById("btn-tela-cheia").addEventListener("click", telaCheia);
  sumario.addEventListener("click", function (e) { if (e.target === sumario) fecharSumario(); });

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || "";
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
    var k = e.key;
    if (k === "Escape") { if (!sumario.hidden) { e.preventDefault(); fecharSumario(); } return; }
    if (!sumario.hidden) return;
    if (k === "ArrowRight") { e.preventDefault(); ir(atual + 2); }
    else if (k === "ArrowLeft") { e.preventDefault(); ir(atual); }
    else if (k === "Home") { e.preventDefault(); ir(1); }
    else if (k === "End") { e.preventDefault(); ir(slides.length); }
    else if (k === "f" || k === "F") { e.preventDefault(); telaCheia(); }
    else if (k === "s" || k === "S") { e.preventDefault(); abrirSumario(); }
  });

  window.addEventListener("hashchange", doHash);
  window.addEventListener("resize", escalar);
  document.addEventListener("fullscreenchange", escalar);

  construir();
  construirSumario();
  escalar();
  doHash();
})();
