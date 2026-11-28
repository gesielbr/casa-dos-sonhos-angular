# Casa dos Sonhos — Angular 22

Migração fiel do projeto componentizado (HTML + CSS + JS) para **Angular 22.3.1** (última estável em 25/11/2026), com SSR + pré-renderização, componentes standalone e Signals.

> **Backup do original:** a pasta `../backup-original/` (fora desta pasta, na raiz do ZIP) é a cópia intacta do projeto anterior. Nada do original foi apagado.

## Como rodar

```bash
npm install
npm start
# abre http://localhost:4200
```

```bash
npm run build
npm run serve:ssr
# build com SSR + pré-renderização, servido em http://localhost:4000
```

```bash
npm test
```

> Não abra o arquivo direto com `file://`. Use `npm start` (dev) ou `npm run serve:ssr` (produção).

## Estrutura (Core / Shared / Features)

```
src/
  index.html                 # shell, fontes, favicon, <app-root>
  styles.css                 # = css/base.css original, verbatim (global)
  main.ts / main.server.ts / server.ts
  app/
    app.component.*          # shell: header + navbar + router-outlet + footer + toast + skip link
    app.config.ts            # Router + anchorScrolling + hidratação
    app.routes.ts            # '' -> Home, 'imoveis/:slug' -> PropertyPage
    app.routes.server.ts     # pré-render: '' + 3 imóveis (getPrerenderParams)
    core/
      models/property.ts     # Property, PropertyPhoto, SeoData
      data/properties-data.ts# fonte única: 3 imóveis, heroSlides, imgUrl(), HOME_SEO
      services/
        seo.service.ts       # ÚNICO lugar que escreve title/meta/canonical/OG/Twitter/JSON-LD
        ui.service.ts        # menu mobile, toast, data-preset (signals)
        properties.service.ts# fachada fina sobre properties-data
    shared/
      header/                # .css = components/header/header.css original
      navbar/                # menu mobile, controlado por UiService (sem Bootstrap JS)
      footer/                # .css = components/footer/footer.css original
      toast/                 # .app-toast global (styles.css)
    features/
      home/
        home.component.*     # compõe hero + sobre + selecionados + proprietarios + contato
        hero/                # slider de 3 imóveis (setas + swipe)
        sobre/
        selecionados/        # cards -> /imoveis/:slug, reveal via IntersectionObserver
        proprietarios/
        contato/             # formulário visual apenas
      property/
        property-page.component.*  # compõe detalhe + interesse + outros, define SEO
        imovel-detalhe/     # galeria + ficha + preço + especialista + compartilhar
        interesse/           # formulário visual apenas da página do imóvel
        outros-imoveis/     # 2 outros imóveis, cards -> /imoveis/:slug
public/
  sitemap.xml                # 4 URLs sem .html
  robots.txt
  img/LEIA-ME.txt           # copie a pasta img/ do projeto original para cá
```

## O que foi preservado

- **Mesmo visual:** cada `*.component.css` é o CSS do componente original, sem alteração de valores. O `src/styles.css` é o `css/base.css` original.
- **Mesmo markup:** cada template reproduz o HTML do componente original (classes, IDs, textos, aria-labels, ordem). As únicas trocas são as marcações do Angular (`[routerLink]`, `@for`, `(click)`, `[src]`, `[innerHTML]` para o `<em>` do headline).
- **Mesmos dados:** os 3 imóveis, textos, preços, features, agentes, fotos, contadores e aria-labels dos cards vêm de `properties-data.ts` (valores copiados do original).
- **Mesmas imagens:** `imgUrl()` mantém a regra original — variante local em `/img/<id>/<variante>.jpeg` quando existe, senão fallback Pexels. Em Angular, `public/img/` é servido na raiz, então `/img/...` funciona em qualquer rota.
- **Mesmos comportamentos:** header sólido ao rolar + sempre sólido na página do imóvel; menu mobile; hero (setas + swipe + contador); galeria (setas, teclado ←/→, miniaturas mobile/desktop, contador, legenda); compartilhar (Web Share no celular, senão copiar link, senão textarea, com toast); `data-preset` (comprar/vender/conhecer) via `UiService`; reveal com `IntersectionObserver` + `prefers-reduced-motion`; skip link focando `#conteudo`.

## O que mudou (porque o framework exige)

| Antes | Agora | Por quê |
|---|---|---|
| `loader.js` faz `fetch()` de componentes | Componentes Angular standalone | Sem `fetch`, sem `file://` bloqueado, HTML já vem no SSR |
| `properties-data.js` global | `core/data/properties-data.ts` + `PropertiesService` | Tipado, testável, sem global |
| `forms.js` (validação + sucesso) | Formulários visuais apenas | Você pediu: sem `required`, sem `was-validated`, sem sucesso. O submit só faz `preventDefault()` |
| Bootstrap JS (`bootstrap.bundle.min.js` + `data-bs-toggle`) | Menu controlado por signal (`UiService.menuOpen`) | Bootstrap JS não é idiomático no Angular; o CSS do Bootstrap continua via `angular.json` |
| `header.js` / `navbar.js` / `footer.js` reescrevendo `#...` para `../index.html#...` | `Router` + `fragment` + `anchorScrolling` | Roteamento real, sem reescrita manual |
| Páginas `imoveis/<slug>.html` | Rotas `/imoveis/:slug` | Rota Angular, pré-renderizada no build |
| Canonical/OG/JSON-LD repetidos em cada `.html` | `SeoService.setSeo()` no `ngOnInit` de cada página | Uma única fonte de verdade, sem duplicação. O serviço limpa o anterior antes de inserir o novo |
| `showProperty()` / `routeFromUrl()` / `#imovel/...` | Não existe | Já tinha sido removido no projeto componentizado; continua removido |

## SEO

- **Home** (`/`): title, description, canonical, OG (sem imagem, como o original), JSON-LD `RealEstateAgent`.
- **Imóvel** (`/imoveis/<slug>`): title, description, canonical, OG + Twitter Card com imagem, JSON-LD `RealEstateListing` + `BreadcrumbList`.
- **Canonicals migradas:** `.../imoveis/casa-horizonte.html` → `.../imoveis/casa-horizonte` (sem `.html`). Troque `https://www.casadossonhos.com.br` pelo domínio real ao publicar (em `properties-data.ts`, `public/sitemap.xml` e `public/robots.txt`).
- **Pré-renderização:** `app.routes.server.ts` pré-renderiza `/` + 3 imóveis. O HTML cru já contém title, meta, canonical, JSON-LD, H1, preço, textos e features — o Google não depende de JS.
- **Validação feita (ver `VERIFICACAO.md`):** checklist de SEO por página, sem duplicação, sem `.html` nos canonicals.

## Formulários

Visuais apenas, nos dois lugares (home + imóvel). Sem `required`, sem `invalid-feedback`, sem `was-validated`, sem `checkValidity()`, sem sucesso, sem envio. O `select[name="interest"]` é pré-selecionado pelo `data-preset` via `UiService.presetInterest` (efeito no componente).

## Novo imóvel

1. Adicione o registro em `core/data/properties-data.ts` (com `seo` + JSON-LD).
2. Pronto: o card aparece em Selecionados, a página é pré-renderizada automaticamente via `getPrerenderParams`, e Outros passa a incluí-lo.

## Checklist rápido

- [ ] Copiar `img/` do projeto original para `public/img/`
- [ ] `npm install` → `npm start` → abrir a home
- [ ] Clicar nos 3 cards → cada um abre `/imoveis/<slug>`
- [ ] Galeria (setas, teclado ←/→, miniaturas), compartilhar, formulários (home + imóvel)
- [ ] Menu mobile, header sólido ao rolar, voltar para a home pelos links do header/footer
- [ ] `npm run build` → conferir `dist/casa-dos-sonhos/browser/` com HTML pré-renderizado
