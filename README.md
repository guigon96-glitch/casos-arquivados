# Casos Arquivados

Catálogo de jogos de detetive para jogar em casa. Publicado no Cloudflare Workers: https://casos-arquivados-detetive.gui-gon96.workers.dev

## Estrutura

```
index.html        → catálogo (lê a lista de casos de casos.json)
casos.json        → lista de casos exibida no catálogo
brinde/           → Caso 1 · O Último Brinde (+ impressao.pdf)
barqueiro/        → Caso 2 · O Barqueiro de Ouro Preto (+ impressao.pdf)
marques/          → Caso 3 · A Madrinha do 7º Andar (+ impressao.pdf, kit.pdf)
foradoar/         → Caso 4 · Fora do Ar (+ vid/ com os vídeos e v.html, destino dos QR Codes)
```

## Como adicionar um caso novo

1. Crie uma pasta com um nome curto, sem espaços nem acentos (ex.: `farol/`), com o `index.html` do jogo, as imagens em `img/` e, se houver, o `impressao.pdf`.
2. Acrescente uma entrada em `casos.json` com `slug` igual ao nome da pasta, a `capa` (ex.: `farol/img/cover.jpg`) e os demais campos.
3. Faça commit e push. O Cloudflare publica sozinho em 1 ou 2 minutos.

Os QR codes de cada PDF apontam para `https://casos-arquivados-detetive.gui-gon96.workers.dev/<slug>/`.

No Caso 4, os QR Codes dos vídeos apontam para `https://casos-arquivados-detetive.gui-gon96.workers.dev/foradoar/v.html?id=v1` (v1 a v6); embaixo de cada um vai o código curto `FDA-V1` a `FDA-V6`, que também funciona na aba Fitas do jogo. As respostas dos lacres, da maleta e do relatório ficam em `foradoar/segredo.js` como SHA-256 (ver `foradoar/cripto.js`); a `v.html` carrega só `foradoar/seg_maleta.js`. Os dois são gerados por `producao/foradoar/gerador/gen_segredo.js` (pasta local, fora do git), junto com `check.js` e `e2e.js`. Códigos extras: `FDA-COFRE` (tela do código da maleta) e `FDA-SITE` (início do jogo).

Campos de `dificuldade` aceitos: Iniciante, Intermediário, Avançado, Especialista.
