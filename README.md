<p align="center">
  <img src="png/classatrium-logo-horizontal.png" alt="ClassAtrium" width="620">
</p>

# ClassAtrium

O ClassAtrium será o portal de entrada do Ecossistema Digital de Aprendizagem Class. Depois de identificar a pessoa, apresentará somente as ferramentas, aulas e recursos autorizados pelo ClassClavis.

**Versão:** 0.4.0

**Estado:** portal navegável de homologação
**Responsável:** Prof. Rogério Bittencourt · INOVALAB — IFSC

## Escopo inicial

- identidade visual oficial completa;
- ícones para navegador, PWA, iOS e Android;
- tokens de cor e tipografia;
- arquitetura inicial da integração com ClassClavis;
- preservação dos créditos e da licença do Ecossistema Class.

O portal usa somente dados demonstrativos nesta versão. Nenhum login, licença ou dado pessoal real é processado.

## Executar localmente

```sh
npm test
npm start
```

O cliente em [`src/classclavis-client.js`](src/classclavis-client.js) define a fronteira da futura integração. Sem uma API configurada, carrega exclusivamente o catálogo demonstrativo.

### Homologação integrada com o ClassClavis

1. inicie o ClassClavis v0.9.0 em `127.0.0.1:4174`;
2. emita uma licença individual para o proprietário no painel local;
3. inicie o ClassAtrium em `127.0.0.1:4180`;
4. clique em **Abrir ClassAtrium** no cabeçalho do ClassClavis.

O ClassClavis emite uma concessão exclusiva para o portal, válida por dez
minutos. O fragmento é apagado imediatamente e a conexão permanece somente em
`sessionStorage`. O token administrativo nunca chega ao ClassAtrium e nenhuma
credencial é gravada no repositório ou em armazenamento persistente.

## Publicação

O portal é publicado automaticamente no GitHub Pages a cada atualização da
ramificação `main`. O endereço oficial de homologação é:

<https://rgbittencourt.github.io/classatrium/>

## Estrutura

- [`svg/`](svg/) — marcas vetoriais oficiais;
- [`png/`](png/) — versões rasterizadas;
- [`web/`](web/) — favicons, manifesto e imagem de compartilhamento;
- [`tokens/`](tokens/) — cores e tipografia;
- [`LEIA-ME.md`](LEIA-ME.md) — manual oficial de aplicação da marca;
- [`docs/arquitetura.md`](docs/arquitetura.md) — arquitetura inicial do portal.

## Preservação da marca

Os arquivos oficiais não devem ser redesenhados, recoloridos, distorcidos ou acrescidos de efeitos. A marca e os créditos originais devem permanecer visíveis em toda distribuição autorizada.

## Aviso jurídico

O uso do código e dos ativos está sujeito à licença própria do Ecossistema Class: uso autorizado, não comercial, sem venda, sem remoção de créditos e sem redistribuição de versões modificadas sem autorização expressa do titular.
