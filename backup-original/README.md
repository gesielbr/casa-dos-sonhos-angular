# Casa dos Sonhos — refatorado em componentes

Mesmo visual, mesma estrutura de conteúdo. O que mudou: cada seção virou um componente independente (HTML + CSS + JS) e cada imóvel virou uma página HTML própria, para SEO.

## Como rodar

```bash
# na raiz do projeto
npx serve .
# ou: python -m http.server 8000
# abra http://localhost:3000 (ou a porta mostrada)
```

Não abra o arquivo direto com `file://` — o `loader.js` usa `fetch()` para carregar os componentes e o navegador bloqueia `fetch` em `file://`.

## Estrutura

```
index.html                  # shell da home: só placeholders [data-component] + base.css + loader
imoveis/
  casa-horizonte.html       # página própria do imóvel (SEO: title, meta, OG, canonical, JSON-LD)
  villa-serena.html
  refugio-da-mata.html
css/
  base.css                  # tokens, tipografia, botões, formulários compartilhados, motion, toast
js/
  loader.js                 # carrega componentes (HTML+CSS+JS), toast, [data-preset], menu mobile
  properties-data.js        # fonte única: dados dos imóveis + heroSlides + imgUrl()
  forms.js                  # lógica compartilhada dos formulários de lead
components/
  header/   header.html  header.css  header.js
  navbar/   navbar.html  navbar.css  navbar.js   # menu mobile (offcanvas)
  hero/     hero.html    hero.css    hero.js
  sobre/    sobre.html   sobre.css   sobre.js    # .js só com comentário (seção estática)
  selecionados/ ...
  proprietarios/ ...                            # .js só com comentário (seção estática)
  contato/  contato.html contato.css contato.js
  footer/   footer.html  footer.css  footer.js
  imovel-detalhe/ imovel-detalhe.html imovel-detalhe.css imovel-detalhe.js  # galeria + ficha + compartilhar
  interesse/ interesse.html interesse.css interesse.js  # formulário de visita da página do imóvel
img/                        # COPIE a pasta img/ do projeto original para cá
```

## Regras seguidas

- **Cada `components/*/*.html` tem só o fragmento** (`<header>`, `<section>`, `<footer>` ou o `<div>` do offcanvas) — sem `<html>`, `<head>` ou `<body>`. Nos `.js` sem lógica (Sobre, Proprietários) há só um comentário.
- **Sem SPA.** Não existe mais `#imovel/...`, `showProperty()` / `showHome()` / `routeFromUrl()`. Os cards em Selecionados são links reais: `imoveis/casa-horizonte.html` etc.
- **Imóveis com SEO.** Cada página em `/imoveis/` tem: `<title>` único, meta description única, canonical, Open Graph + Twitter Card com imagem, JSON-LD (`RealEstateListing` + `BreadcrumbList`), H1 com o nome do imóvel e todo o conteúdo (preço, textos, features, especialista) **no HTML** — não via JS. Por isso o detalhe e o interesse estão **inline** nessas páginas; os arquivos `components/imovel-detalhe/*.html` e `components/interesse/*.html` são a fonte de referência do mesmo markup (ao alterar, altere nos dois lugares).
- **Mesmos estilos.** O `style.css` original foi dividido entre `css/base.css` (compartilhado) e cada `components/*/*.css` (só a sua seção), sem alterar valores visuais. Os `@media` finais do original foram distribuídos para o componente de cada regra.
- **Caminhos.** A estrutura nova muda a profundidade dos arquivos, então:
  - `index.html` → `./css/...`, `./js/...`, `./img/...`
  - `imoveis/*.html` → `../css/...`, `../js/...`, `../img/...`
  - `components/*/*.html` → imagens como `../../img/...` (relativo ao arquivo do componente). O `loader.js` reescreve `../../img/` para `./img/` ou `../img/` conforme a página que carrega o componente.
  - `components/*/*.css` → `url()` (se houver) é relativo ao arquivo CSS, funciona sem reescrita.
  - `js/properties-data.js` → `imgUrl()` usa `getBasePath()`: `./img/` na raiz, `../img/` em `/imoveis/`.
  - Links `#...` do header/navbar/footer: na home funcionam como antes; nas páginas de imóvel, `header.js` / `navbar.js` / `footer.js` reescrevem para `../index.html#...` (e `#contato` → `#interesse` no menu mobile).

## O que manter sincronizado ao editar

- **Conteúdo de um imóvel:** edite a página em `imoveis/<slug>.html` (é ela que o Google lê) + `components/imovel-detalhe/imovel-detalhe.html` + `components/interesse/interesse.html` (referência) + `js/properties-data.js` (galeria do imóvel + Hero).
- **Novo imóvel:** copie uma página de `imoveis/`, troque title/meta/OG/canonical/JSON-LD/conteúdo, adicione o card em `components/selecionados/selecionados.html` e o registro em `js/properties-data.js`.
- **Domínio:** troque `https://www.casadossonhos.com.br` (canonical, OG, JSON-LD) pelo domínio real ao publicar.

## Checklist rápido

- [ ] Copiar `img/` do projeto original para `./img/`
- [ ] Rodar com servidor local e abrir a home
- [ ] Clicar nos 3 cards → cada um abre sua página em `/imoveis/`
- [ ] Galeria (setas, teclado ←/→, miniaturas), compartilhar, formulários (home + imóvel)
- [ ] Menu mobile, header sólido ao rolar, voltar para a home pelos links do header/footer
