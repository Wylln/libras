# Variação linguística em Libras: Hand Talk, YouTube e sala de aula

Apresentação em forma de site estático com 33 slides, pronta para o GitHub Pages. Não usa npm, build, framework nem arquivos externos.

Estrutura: `index.html`, `css/style.css`, `js/app.js`, `js/conteudo.js` e a pasta `videos/`.

## 1. Como preencher o conteúdo e os vídeos

**Textos.** Abra `js/conteudo.js` e escreva entre as aspas. Campo vazio (`""`) aparece como `[ ]` em cinza. Não altere os `id` nem os nomes dos campos.

- `capa`: nomes do grupo e turma/professor.
- `grupos`: o campo `pesquisadoPor` de cada integrante.
- `palavras`: `notas` (mãos, movimento, expressão, sala de aula, conclusão), `sentido` (aparece só em baixo, legal, como e porque) e `youtube` (`canal`, `link`, `id`, `inicio`, `fim`).
- `frases`: `observacoes`.
- `avaliacao`: `nota` e `justificativa`.
- `melhorias`: `problema`, `solucao`, `beneficio`.
- `conclusao` e `referencias`. Os canais e links preenchidos em `palavras` também entram na lista de referências.

**Vídeos.** Coloque os arquivos `.mp4` na pasta `videos/`, com o id da palavra (sem acento):

- `videos/<id>-handtalk.mp4`
- `videos/<id>-youtube.mp4`
- `videos/<id>-sala.mp4` (opcional: o terceiro vídeo só aparece se o arquivo existir ou se o campo `salaDeAula` estiver preenchido)
- Frases: `videos/frase-1-handtalk.mp4` até `videos/frase-5-handtalk.mp4`

Ids das palavras: irma, pai, familia, prima, bonito, legal, baixo, inteligente, triste, trabalhar, gostar, amar, como, qual, onde, porque, semana, ferias, tambem, mas.

Se um arquivo não existir, o slide mostra a caixa tracejada "Vídeo ainda não adicionado: nome-do-arquivo".

**Vídeo do YouTube.** Se `youtube.id` estiver preenchido, o slide usa o player incorporado (com `inicio` e `fim` em segundos). Se estiver vazio, usa `videos/<id>-youtube.mp4`.

> **Aviso:** o botão "Reproduzir os dois juntos" e os botões de velocidade (0,5x / 0,75x / 1x) só atuam nos vídeos locais. O vídeo incorporado do YouTube fica de fora da sincronização.

**Teclas:** setas ← →, Home, End, F (tela cheia), S (sumário), Esc (fecha o sumário). Dá para linkar um slide com `#3`, `#22` etc.

## 2. Como comprimir vídeos grandes

O envio de arquivos pelo navegador do GitHub aceita até 25 MB por arquivo. Recorte só o trecho do sinal e comprima, com ffmpeg ou HandBrake.

Exemplo com ffmpeg (começa em 3 s, dura 6 s, altura 720 px, sem áudio):

```
ffmpeg -ss 3 -i entrada.mp4 -t 6 -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart videos/irma-handtalk.mp4
```

No HandBrake: escolha o preset "Fast 720p30", ajuste o intervalo (início e fim) em "Range" e salve como MP4.

## 3. Como publicar no GitHub Pages

1. Crie um repositório **público** no GitHub.
2. Envie todos os arquivos deste projeto (incluindo `.nojekyll` e a pasta `videos/`).
3. Vá em **Settings > Pages**, em "Build and deployment" escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)`, e salve.
4. Aguarde alguns minutos. O site fica em `usuario.github.io/repositorio/`.

Todos os caminhos são relativos, então funciona dentro de `usuario.github.io/repositorio/`.

## 4. Como testar offline

Baixe o ZIP do repositório, extraia e abra `index.html` no navegador. Tudo funciona sem internet, exceto os vídeos incorporados do YouTube.

## 5. Privacidade

O site é público. Não publiquem vídeos de colegas ou do professor sem autorização.

## 6. Lembrete

O site não substitui o relatório escrito, o quadro comparativo e a apresentação oral pedidos no PDF da atividade.
