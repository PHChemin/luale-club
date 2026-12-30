# Deploy — GitHub Pages e domínio

## 1. Ativar Pages com Actions (uma vez por repo)

1. No GitHub: **Settings → Pages**
2. Em **Build and deployment → Source**, escolha **GitHub Actions**
3. Faça push na `main` (ou rode o workflow manualmente em **Actions**)
4. O workflow `.github/workflows/deploy.yml` faz: `npm ci` → `npm run build` → publica `dist/`

Site: `https://www.lualemailclub.com.br/`. O endereço `https://phchemin.github.io/luale-club/` também funciona enquanto o domínio não está configurado no Pages.

## 2. Domínio personalizado

Documentação oficial: [Configuring a custom domain](https://docs.github.com/pt/pages/configuring-a-custom-domain-for-your-github-pages-site).

### No GitHub

1. **Settings → Pages → Custom domain**
2. Digite `www.lualemailclub.com.br`
3. Salve e aguarde a checagem DNS
4. Depois de ok, marque **Enforce HTTPS**
5. O mesmo domínio está em `url` (`src/site.config.ts`: canonical, Open Graph, sitemap e robots) e em `public/CNAME`

Configure o DNS **antes** de salvar o domínio no Pages: a partir daí o endereço `github.io` redireciona para ele.

### No DNS do domínio (registrador)

| Tipo | Nome | Valor |
| --- | --- | --- |
| CNAME | www | `phchemin.github.io` |
| A | @ | `185.199.108.153` |
| A | @ | `185.199.109.153` |
| A | @ | `185.199.110.153` |
| A | @ | `185.199.111.153` |

Com os registros `A`, `lualemailclub.com.br` redireciona para o `www`.

Propagação: minutos a 48h. Enquanto isso o `*.github.io` já funciona.

### Atenção

- Domínio tem custo anual (geralmente do cliente) — hospedagem Pages é R$ 0.
- Se desativar o Pages com DNS ainda apontando, risco de *domain takeover*. Remova o custom domain e limpe o DNS ao encerrar o projeto.

## 3. Fluxo local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/ pré-renderizado
npm run preview  # testa o build
```

## 4. Checklist de entrega

- [ ] Source do Pages = GitHub Actions
- [ ] Último workflow em verde
- [ ] Domínio configurado (se houver) + HTTPS
- [ ] `site.url` = domínio final; `/robots.txt` e `/sitemap.xml` respondem
- [ ] WhatsApp / e-mail / redes testados no ar
- [ ] Revisão completa: skill `delivery-qa`
