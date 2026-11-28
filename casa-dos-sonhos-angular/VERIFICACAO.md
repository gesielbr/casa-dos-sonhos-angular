# Verificação — o que foi conferido sem rodar o build

> O ambiente onde este ZIP foi gerado não tem `npm` / acesso à internet, então o `npm install` + `ng build` **não** foi executado aqui. Rode os comandos abaixo na sua máquina para confirmar. O que foi conferido aqui foi por leitura do código (grep), não por build.

## Como validar na sua máquina

```bash
npm install
npm start
# http://localhost:4200 — navegue na home e nos 3 imóveis
npm run build
npm run serve:ssr
# http://localhost:4000 — veja o HTML cru (View Source) de cada página
npm test
```

## Checklist de SEO (conferir no HTML cru após `npm run build`)

| Página | Title | Description | Canonical | OG | Twitter | JSON-LD | H1 |
|---|---|---|---|---|---|---|---|
| `/` | Casa dos Sonhos \| Imóveis com história | curadoria de imóveis extraordinários… | `https://www.casadossonhos.com.br/` | website, sem imagem (como o original) | — (como o original) | `RealEstateAgent` | O lugar certo muda tudo. |
| `/imoveis/casa-horizonte` | Casa Horizonte \| Casa dos Sonhos | Casa Horizonte no Jardim Europa… | `.../imoveis/casa-horizonte` (sem `.html`) | article + imagem `img/8134748/1000x780.jpeg` | summary_large_image + imagem | `RealEstateListing` + `BreadcrumbList` | Casa Horizonte. |
| `/imoveis/villa-serena` | Villa Serena \| Casa dos Sonhos | Villa Serena no Jardim Paulistano… | `.../imoveis/villa-serena` | article + imagem `img/17947890/1000x780.jpeg` | summary_large_image + imagem | `RealEstateListing` + `BreadcrumbList` | Villa Serena. |
| `/imoveis/refugio-da-mata` | Refúgio da Mata \| Casa dos Sonhos | Refúgio da Mata no Alto de Pinheiros… | `.../imoveis/refugio-da-mata` | article + imagem `img/34569487/1000x780.jpeg` | summary_large_image + imagem | `RealEstateListing` + `BreadcrumbList` | Refúgio da Mata. |

Verifique também:
- [ ] Navegar de um imóvel para outro **não acumula** canonical / JSON-LD / OG antigos (o `SeoService` remove o anterior antes de inserir o novo).
- [ ] `public/sitemap.xml` tem 4 URLs sem `.html`.
- [ ] `public/robots.txt` aponta para o sitemap correto.

## O que foi verificado por grep neste ZIP

- [ ] Nenhum `required` em atributo HTML de formulário (só `@Input({ required: true })`, que é API do Angular).
- [ ] Nenhum `invalid-feedback`, `was-validated`, `needs-validation`, `checkValidity()`, `showFormSuccess` ou `form-success`.
- [ ] Nenhum `data-preset`, `data-bs-*`, `data-home-top` ou `data-component` nos templates (o preset agora é `UiService` + `(click)`).
- [ ] Nenhum `bootstrap.bundle.min.js`, `loader.js`, `properties-data.js` ou `forms.js` referenciado.
- [ ] Nenhum `.html` nos canonicals / sitemap (só em `templateUrl`, que é do Angular).
- [ ] Nenhum `showProperty()` / `showHome()` / `routeFromUrl()` / `#imovel/...`.
- [ ] Cada `*.component.css` é o CSS original do componente, sem alteração de valores.
- [ ] `src/styles.css` é o `css/base.css` original.
- [ ] 3 imóveis com os mesmos preços, stats, features, agentes, fotos e textos do original.
- [ ] Formulários com as mesmas opções e labels do original (home: comprar/vender/conhecer/outro; imóvel: conhecer/comprar/vender/outro).
