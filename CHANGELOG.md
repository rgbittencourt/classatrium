# Changelog

## [0.20.1] - 2026-12-07

- atualiza as versões dos cards a cada minuto enquanto o ClassAtrium permanece aberto;
- sincroniza o catálogo de contingência do ClassTilpass com a versão `0.15.3`;
- reduz o atraso visual depois da publicação de uma nova versão de qualquer aplicativo.

## [0.20.0] - 2026-12-07

- adiciona o ClassTilpass `0.15.0` ao catálogo e ao fluxo de abertura licenciada;
- inclui a marca oficial do aplicativo e o endereço de homologação protegido;
- recebe versão e estado atualizados automaticamente pelo ClassClavis `0.40.0`.

## [0.19.0] - 2026-12-06

- atualiza automaticamente as versões de todos os cards na abertura e a cada cinco minutos;
- exibe a versão publicada pela própria aplicação, recebida do ClassClavis;
- preserva a última versão conhecida quando uma fonte estiver temporariamente indisponível.

## [0.18.3] - 2026-12-06

- apresenta ClassAuthor `2.0.0` no catálogo de contingência;
- registra a nova geração da interface sem alterar o endereço, a licença ou o fluxo de abertura;
- mantém o catálogo remoto do ClassClavis como fonte oficial dos cards.

## [0.18.2] - 2026-12-05

- sincroniza o catálogo de contingência com ClassAuthor `1.25.2`;
- registra o redesenho do ClassAuthor como interface principal de produção, sem identificação de teste;
- preserva o catálogo remoto do ClassClavis como fonte oficial dos cards.

## [0.18.1] - 2026-12-05

- sincroniza a cópia local de contingência com as portarias padronizadas de ClassAtelier `1.40.2`, ClassAcervo `1.9.1` e ClassPuente `0.12.1`;
- o catálogo remoto do ClassClavis continua sendo a fonte oficial exibida nos cards.

## [0.18.0] - 2026-12-04

- torna o catálogo devolvido pelo ClassClavis a fonte oficial das versões, endereços e estados exibidos nos cards;
- mantém o catálogo local somente como apoio visual e contingência, evitando que uma cópia antiga substitua dados atuais do servidor;
- sincroniza o catálogo de contingência com ClassAuthor `1.25.0`, ClassAtelier `1.40.1`, ClassAcervo `1.9.0` e ClassClavis `0.38.2`.

## [0.17.5] - 2026-12-04

- reforça a persistência da sessão do único proprietário: após a identidade ser confirmada pelo ClassClavis, a conexão permanente é promovida explicitamente ao armazenamento durável e mantida também na aba atual;
- impede que uma simples atualização do ClassAtrium volte a pedir a credencial permanente.

## [0.17.4] - 2026-12-04

- sincroniza ClassAtelier `1.39.1`, que corrige a marca exibida durante “Validando seu acesso…”.

## [0.17.3] - 2026-12-04

- sincroniza ClassAtelier `1.39.0`, agora com validação de licença antes de abrir o editor;
- sincroniza ClassAuthor `1.24.0`, que exige a sessão licenciada do Atelier nas operações integradas.

## [0.17.2] - 2026-12-04

- sincroniza ClassAuthor `1.23.2`, com capa rolável e validação silenciosa antes de mostrar uma eventual portaria.

## [0.17.1] - 2026-12-04

- sincroniza o catálogo com ClassAuthor `1.23.1`, que corrige o travamento e devolve a rolagem de segurança ao workspace.

## [0.17.0] - 2026-12-04

- mantém permanentemente no navegador a sessão do único proprietário, sem guardar o texto da credencial humana;
- mostra “Proprietário · acesso global permanente”, sem horário de encerramento;
- conserva sessões temporárias e prazos de licença para todas as demais pessoas.

## [0.16.9] - 2026-12-04

- corrige a identificação visual da validade: a credencial do proprietário é permanente; somente a sessão técnica da aba possui horário de encerramento.

## [0.16.8] - 2026-12-04

- sincroniza o catálogo com ClassClavis `0.35.0`, que troca a concessão do card por uma sessão administrativa do proprietário sem solicitar outra chave.

## [0.16.7] - 2026-12-04

- sincroniza o catálogo com ClassClavis `0.34.2`, que autoriza a origem oficial do ClassAuthor a criar sua sessão protegida.

## [0.16.6] - 2026-12-04

- passa a chamar corretamente a entrada de credencial pessoal do Ecossistema Class, emitida e administrada pelo ClassClavis;
- esclarece que o ClassAtrium não emite uma segunda credencial e que o término da sessão técnica não altera a credencial permanente do proprietário;
- sincroniza ClassClavis `0.34.1`.

## [0.16.5] - 2026-12-04

### Alterado

- sincroniza ClassAuthor `1.23.0` e ClassClavis `0.34.0`;
- lança o ClassAuthor pela sessão de aplicação protegida;
- mantém o código de IA do ClassAuthor separado da licença de uso.

## [0.16.4] - 2026-12-04

### Alterado

- sincroniza ClassClavis `0.33.0` e ClassAcervo `1.8.0`;
- lança o ClassAcervo pela nova sessão de aplicação protegida;
- mantém os sites públicos das aulas fora da área administrativa.
- esclarece no manual que a sessão do portal dura dez minutos sem reduzir a validade do código pessoal ou da licença.

## [0.16.3] - 2026-12-04

### Alterado

- catálogo sincronizado com ClassPuente `0.12.0` e ClassClavis `0.32.0`;
- ClassPuente permanece disponível, mas sua CAPA agora exige lançamento autorizado pelo ClassAtrium.

## [0.16.2] - 2026-12-03

### Corrigido

- card do próprio ClassAtrium passa a usar ícone, versão, subtítulo, descrição e manual oficiais;
- ClassAtrium e ClassNotlibro passam a aparecer como `Disponível`, refletindo sua situação atual.

## [0.16.1] - 2026-12-03

### Alterado

- catálogo sincronizado com ClassClavis `0.31.1`, que torna permanente exclusivamente o acesso pessoal do proprietário.

## [0.16.0] - 2026-12-03

### Adicionado

- todos os cards com endereço passam pelo corretor de lançamento do ClassClavis;
- URL oficial e concessão curta são obtidas de `POST /app-launches` somente após nova verificação da licença;
- aplicação, capacidade e destino deixam de depender do link direto renderizado no HTML.

### Segurança

- aplicação sem licença não recebe URL oficial nem concessão;
- token curto continua somente no fragmento e deve ser removido pela ferramenta de destino;
- origens estáticas públicas continuam identificadas como limitação até sua integração ao gateway.

## [0.15.1] - 2026-12-03

### Corrigido

- o endereço publicado do catálogo do Atrium prevalece sobre cadastros remotos antigos, garantindo que o ClassPuente abra em `/public/` e limpe imediatamente a concessão curta do fragmento;
- catálogo sincronizado com ClassClavis `0.27.1`.

## [0.15.0] - 2026-12-03

### Adicionado

- abertura autorizada do ClassPuente com concessão curta `activity.configure` emitida pelo ClassClavis;
- transporte da concessão somente no fragmento e sem armazenamento persistente;
- recusa da abertura quando o ClassClavis não confirma a capacidade específica.

### Alterado

- catálogo sincronizado com ClassClavis `0.27.0`, ClassPuente `0.10.0` e ClassNotlibro `0.6.0`.

Todas as mudanças relevantes seguem o Versionamento Semântico.

## [0.14.1] - 2026-12-02

### Corrigido

- catálogo sincronizado com o ClassClavis 0.21.0.

## [0.14.0] - 2026-12-02

### Alterado

- removido o catálogo demonstrativo para visitantes sem concessão;
- ferramentas passam a ser exibidas somente após validação real pelo ClassClavis;
- acesso sem sessão permanece restrito à capa e ao formulário de código pessoal.

## [0.13.3] - 2026-12-02

### Atualizado

- catálogo sincronizado com o ClassClavis 0.20.0 e seu reconhecimento institucional por múltiplos domínios.

## [0.13.2] - 2026-12-02

### Corrigido

- catálogo sincronizado com o ClassClavis 0.19.0.

## [0.13.1] - 2026-12-02

### Corrigido

- catálogo sincronizado com o ClassClavis 0.18.0;
- endereço do manual do ClassClavis atualizado para o fluxo operacional vigente.

## [0.13.0] - 2026-12-02

### Adicionado

- validação de código pessoal diretamente na capa;
- troca segura do código por concessão curta do ClassClavis;
- atualização imediata da identidade e do catálogo autorizado;
- mensagens específicas para código inválido, revogado ou expirado.

## [0.12.1] - 2026-12-02

### Corrigido

- ocultação reforçada por classe para impedir qualquer resíduo visual da segunda etapa;
- versionamento dos recursos de fluxo para invalidar caches da publicação anterior.

## [0.12.0] - 2026-12-02

### Alterado

- capa de entrada separada do catálogo de ferramentas;
- ferramentas e continuidade aparecem somente após a ação explícita de entrada;
- navegação permite retornar à capa e respeita o histórico do navegador.

## [0.11.0] - 2026-12-02

### Alterado

- capa de entrada reconstruída a partir do padrão visual do ClassAuthor;
- composição editorial em duas colunas, tipografia, escala, pesos, cores e espaçamentos normalizados;
- cartão de identidade e chamada principal alinhados ao padrão oficial de entrada;
- catálogo sincronizado com o ClassClavis 0.14.0.

## [0.10.5] - 2026-12-02

### Alterado

- catálogo sincronizado com o ClassNotlibro `0.4.2` após a aplicação integral do padrão visual do Ecossistema Class.

## [0.10.4] - 2026-12-02

### Alterado

- barra inferior alinhada integralmente ao padrão oficial do ClassAtelier;
- catálogo sincronizado com ClassAuthor 1.22.1, ClassAcervo 1.7.3, ClassPuente 0.9.3, ClassSaga 0.6.3 e ClassClavis 0.13.3.

## [0.10.3] - 2026-12-02

### Alterado

- catálogo sincronizado com ClassAcervo 1.7.2, ClassPuente 0.9.2 e ClassSaga 0.6.2.

## [0.10.2] - 2026-12-01

### Alterado

- catálogo sincronizado com ClassAcervo 1.7.1, ClassPuente 0.9.1, ClassNotlibro 0.4.1 e ClassClavis 0.13.1.

## [0.10.1] - 2026-12-01

### Corrigido

- cartão do ClassClavis passa a abrir a interface publicada, não o repositório GitHub;
- catálogo sincronizado com o ClassClavis v0.13.0.

## [0.10.0] - 2026-12-01

### Adicionado

- links funcionais de homologação para ClassAuthor, ClassAtelier, ClassAcervo, ClassPuente, ClassNotlibro e ClassSaga;
- acesso técnico ao repositório do ClassClavis enquanto sua interface administrativa pública permanece em implantação.

### Alterado

- versões do ClassAcervo, ClassPuente e ClassNotlibro sincronizadas após a adoção do padrão visual ClassAuthor.

## [0.9.1] - 2026-12-01

### Corrigido

- catálogo do ClassAtrium sincronizado com o ClassClavis v0.12.0 após a adoção do padrão visual ClassAuthor.

## [0.9.0] - 2026-12-01

### Adicionado

- versão semântica visível em todos os cartões de ferramentas;
- acesso ao manual específico de cada aplicação disponível ou em piloto;
- indicação explícita quando um manual ainda está em preparação;
- botão para o Manual Completo do Ecossistema Class no cabeçalho;
- validação automatizada do formato semântico das versões do catálogo.

## [0.8.0] - 2026-12-01

### Alterado

- interface passa a seguir integralmente o padrão visual do ClassAuthor;
- cabeçalho usa assinatura compacta padronizada, com a mesma espessura, escala e hierarquia tipográfica;
- fundo geral, superfícies, bordas, títulos e textos adotam os tokens funcionais do ClassAuthor;
- cartões deixam de reduzir logotipos completos e passam a compor ícone, nome e subtítulo em HTML legível;
- todas as ferramentas recebem subtítulo funcional explícito, inclusive o ClassClavis;
- versão atualizada para `0.8.0` conforme Versionamento Semântico.

## [0.7.2] - 2026-12-01

### Corrigido

- favicon passa a usar o ícone oficial quadrado, com cantos arredondados e fundo claro;
- referências do navegador recebem versão para invalidar o favicon antigo em cache.

## [0.7.1] - 2026-12-01

### Corrigido

- ampliação da marca completa no cabeçalho para melhorar a leitura do nome e do subtítulo.

## [0.7.0] - 2026-12-01

### Alterado

- cabeçalho passa a seguir o padrão visual do ClassAuthor;
- marca positiva sobre fundo branco, barra fina e ações compactas;
- perfil antecede o indicador discreto de estado;
- padrão de cabeçalho e rodapé documentado como regra do Ecossistema Class.

## [0.6.0] - 2026-12-01

### Alterado

- cartões passam a usar os logotipos oficiais das nove aplicações;
- cabeçalho corrige a sobreposição entre estado e perfil;
- rodapé institucional adota a mesma composição profissional do ClassSaga;
- pacote do GitHub Pages passa a incluir os ativos oficiais compartilhados.

## [0.5.2] - 2026-12-01

### Corrigido

- atualização das ações oficiais de empacotamento e implantação do GitHub Pages para versões compatíveis com Node 24.

## [0.5.1] - 2026-12-01

### Corrigido

- inclusão da folha de estilos da sessão no pacote publicado pelo GitHub Pages.

## [0.5.0] - 2026-12-01

### Adicionado

- integração remota validada com o ClassClavis em Cloudflare Workers;
- indicação do prazo da concessão temporária;
- encerramento manual da sessão autorizada;
- limpeza automática de concessões expiradas;
- exigência de HTTPS fora do desenvolvimento local.

## [0.4.0] - 2026-12-01

### Segurança

- substituição do token administrativo por concessão temporária do ClassClavis;
- remoção da compatibilidade com fragmentos `token` no portal;
- armazenamento da concessão somente durante a sessão da aba.

## [0.3.0] - 2026-12-01

### Adicionado

- consumo da projeção licenciada `GET /me/apps` do ClassClavis;
- conexão local efêmera por fragmento e `sessionStorage`;
- identidade e modo de acesso atualizados dinamicamente;
- enriquecimento seguro do catálogo autorizado;
- abertura de ferramentas apenas quando há URL HTTPS concedida.

## [0.2.0] - 2026-12-01

### Adicionado

- portal navegável e responsivo de homologação;
- cabeçalho, identificação demonstrativa e rodapé institucional;
- catálogo inicial de nove ferramentas do Ecossistema Class;
- filtros por área e busca textual;
- estados disponível, piloto e em preparação;
- área reservada à continuidade de aulas e atividades;
- cliente adaptador para futura integração com ClassClavis;
- manifesto PWA compatível com publicação em subdiretório;
- testes do catálogo e da identificação explícita do modo demonstrativo;
- publicação automatizada no GitHub Pages.

## [0.1.0] - 2026-12-01

### Adicionado

- identidade visual oficial do ClassAtrium;
- logotipos, símbolo, ícones de aplicativo, favicons e imagem Open Graph;
- manifesto PWA e fragmento de cabeçalho web;
- tokens oficiais de cores e tipografia;
- manual de aplicação e preservação da marca;
- documentação da arquitetura inicial do portal;
- licença e créditos do Ecossistema Class.
