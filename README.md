<p align="center">
  <img src="png/classatrium-logo-horizontal.png" alt="ClassAtrium" width="620">
</p>

# ClassAtrium

O ClassAtrium será o portal de entrada do Ecossistema Digital de Aprendizagem Class. Depois de identificar a pessoa, apresentará somente as ferramentas, aulas e recursos autorizados pelo ClassClavis.

**Versão:** 0.20.0

Todos os cards com endereço passam pelo corretor de lançamento do ClassClavis. O Atrium não confia no destino renderizado no HTML: solicita ao servidor a URL oficial e uma concessão curta para a aplicação e capacidade licenciadas. ClassAuthor, ClassAtelier, ClassAcervo e ClassPuente já validam essa concessão e mostram somente a portaria quando alguém usa o endereço direto.

As versões mostradas nos cards também vêm do ClassClavis. A cada abertura e a cada cinco minutos enquanto o portal estiver aberto, ele consulta automaticamente a versão publicada pela própria aplicação. Se uma fonte estiver temporariamente indisponível, o card preserva a última versão conhecida no catálogo.

**Estado:** portal navegável de homologação
**Responsável:** Prof. Rogério Bittencourt · INOVALAB — IFSC

## Escopo inicial

- identidade visual oficial completa;
- ícones para navegador, PWA, iOS e Android;
- tokens de cor e tipografia;
- arquitetura inicial da integração com ClassClavis;
- preservação dos créditos e da licença do Ecossistema Class.

Sem uma concessão válida, o portal não exibe nenhuma ferramenta. A pessoa informa a credencial pessoal emitida pelo ClassClavis e o ClassAtrium recebe dele apenas a identidade mínima e o catálogo efetivamente autorizado. O Atrium não emite uma segunda credencial. Para o proprietário, tanto a credencial quanto a sessão técnica do portal são permanentes; para as demais pessoas, a sessão do portal é temporária.

## Executar localmente

```sh
npm test
npm start
```

O cliente em [`src/classclavis-client.js`](src/classclavis-client.js) define a fronteira da integração. Sem uma concessão válida do ClassClavis, mantém o catálogo integralmente bloqueado.

### Homologação integrada com o ClassClavis

1. abra o ClassClavis e entre como proprietário;
2. em **Acessos ao Atrium**, escolha a pessoa, as ferramentas e a validade;
3. copie o código pessoal exibido uma única vez;
4. abra o ClassAtrium e valide esse código na capa.

O ClassClavis troca o código por uma concessão exclusiva para o portal. Para o proprietário, a sessão é permanente e fica em `localStorage`; para as demais pessoas, vale dez minutos e fica somente em `sessionStorage`. O token administrativo nunca chega ao ClassAtrium e nenhuma credencial humana é gravada no repositório ou no navegador.

Os dez minutos pertencem somente à sessão técnica das demais pessoas, não à licença nem ao código pessoal. Quando terminam, o catálogo é bloqueado e a pessoa se identifica novamente. A sessão do proprietário não termina automaticamente. Códigos das demais pessoas respeitam a data definida no ClassClavis. A tabela canônica de tempos está no manual [Prazos, validades e janelas de segurança](https://github.com/rgbittencourt/classclavis/blob/main/docs/PRAZOS-E-VALIDADES.md).

Ao abrir o ClassPuente, o Atrium solicita ao ClassClavis uma concessão adicional de cinco minutos, limitada ao público `classpuente` e à capacidade `activity.configure`. Ela é enviada somente no fragmento, removida imediatamente pelo ClassPuente e não acompanha o endereço do Moodle.

A integração remota foi validada em 1º de dezembro de 2026 com a API
`classclavis-homologacao` no plano gratuito da Cloudflare. A concessão expirada
é rejeitada e removida da sessão; o usuário também pode encerrá-la manualmente.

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
- [`docs/padrao-visual.md`](docs/padrao-visual.md) — padrão obrigatório de cabeçalho e rodapé do Ecossistema Class.

## Preservação da marca

Os arquivos oficiais não devem ser redesenhados, recoloridos, distorcidos ou acrescidos de efeitos. A marca e os créditos originais devem permanecer visíveis em toda distribuição autorizada.

## Aviso jurídico

O uso do código e dos ativos está sujeito à licença própria do Ecossistema Class: uso autorizado, não comercial, sem venda, sem remoção de créditos e sem redistribuição de versões modificadas sem autorização expressa do titular.
