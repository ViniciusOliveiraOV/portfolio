# Portfolio - Vinicius Oliveira

Portfolio pessoal de desenvolvedor de software criado com Astro e TypeScript.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Publicação

O GitHub Actions verifica os tipos, gera o site e publica no GitHub Pages a cada
push na branch `main`. Também é possível executar o workflow **Deploy to GitHub
Pages** manualmente na aba Actions.

Endereço inicial: https://viniciusoliveiraov.github.io/portfolio/

Em **Settings → Pages**, a opção **Source** deve estar em **GitHub Actions**.
O workflow usa o endereço configurado no GitHub Pages para gerar os caminhos dos
arquivos CSS, tanto no endereço inicial quanto em um domínio próprio.

### Domínio próprio

Para usar `https://viniciusoliveiraov.dev/`:

1. Registre o domínio em um registrador de sua escolha.
2. Verifique o domínio nas configurações da sua conta GitHub e adicione
   `viniciusoliveiraov.dev` em **Settings → Pages → Custom domain** do repositório.
3. No painel DNS do registrador, configure os registros abaixo.
4. Execute novamente o workflow **Deploy to GitHub Pages** para gerar o site na
   raiz do domínio.
5. Após a validação DNS e a emissão do certificado, ative **Enforce HTTPS** no
   GitHub Pages.

| Tipo | Nome | Valor |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

Referência: [configurar domínio próprio no GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
