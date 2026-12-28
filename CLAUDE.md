# A Biblia Comentada (abibliacomentada-af.online)

Site de afiliado em portugues (Brasil) sobre o curso **A Biblia Comentada** do
**Rodrigo Silva** (plataforma Eduzz). Tom comercial (skill global `pagina-afiliado`).

## Publicacao (modelo A)
Branch `fonte` = trabalho; branch `main` = saida, escrita so pelo GitHub Actions; a Hostinger (`u524133116`)
puxa a `main`. GitHub `michelgringa1/abibliacomentada-af`, git `michelgringa1@gmail.com`.
Pasta publicada: `upload-principal/`. Commit, push e publicacao: so com ordem do Michel.

```
node build/build.mjs
node build/seo-gate.mjs
node "%USERPROFILE%\.claude\tools\tom-comercial\scan.mjs" upload-principal
git add <arquivos> && git commit -m "<mensagem>" && git push origin fonte
```

## Pagina de afiliado

- **Idioma e pais:** portugues do Brasil (keywords: `--pais brasil --idioma pt`)
- **Publico:** brasileiros interessados em estudo biblico, teologia e arqueologia biblica
- **Especialista:** Rodrigo Silva (site oficial: abibliacomentadaoficial.com.br)
- **Produto:** A Biblia Comentada (plataforma Eduzz)
- **Links de afiliado:** `build/links.mjs`; Eduzz (sem src= -- rastreio so pelo GA4 cta_source)
- **Rastreio:** GA4 `G-L0WEYPTH85` (`cta_source`, `offer`, `page_path` registrados)
- **Aviso de afiliado:** so no rodape
- **Pagina Sobre:** `/sobre/` (unico lugar com a explicacao do metodo)
- **Saida para o scanner:** `upload-principal/`
- **Imagens:** oficiais da pagina de captura do Rodrigo Silva, autorizadas pelo Michel (28/12/2026)
- **Excecoes ao modelo:** nenhuma
- **Sem e-mail:** o site nao mostra e-mail nem tem pagina de contato (Michel, 28/12/2026); `/contato/` redireciona para `/sobre/`

## Planos e precos (fonte oficial, 28/12/2026)

- **Essencial:** R$ 9,90/mes (audio biblia, busca por voz, devocionais, comentarios, IA, offline, planos de estudo, primeira aula gratis)
- **Anual:** 12x R$ 59,90 ou R$ 599,00 a vista (MELHOR OPCAO -- inclui videocursos, Hebraico, Grego, Biblia & Dinheiro, Arqueologia, series, certificado)
- **Mensal:** R$ 64,90/mes (mesmo conteudo do anual)
- **Garantia:** 7 dias incondicional
- **+30.000 alunos**

## Regras que nao se negociam

1. Edite em `build/`, nunca em `upload-principal/`.
2. Nenhuma credencial em HTML ou JS.
3. Nunca o parametro `source` no analytics; use `cta_source`.
4. Sem travessao (-- ou -) em texto de pagina.
5. **Tom comercial, nada inventado** (skill `pagina-afiliado`, secao 4).
6. Links de afiliado so via `affLink()` a partir de `build/links.mjs`, exatamente como o Michel mandou.
7. Commit e push so com autorizacao do Michel.
8. Cookies: Consent Mode v2 (negado por padrao) e aviso no canto inferior direito.
9. Nao construa nada fora do pedido.
10. Nunca abrir o link de afiliado com o parametro `?a=` (registra clique).
