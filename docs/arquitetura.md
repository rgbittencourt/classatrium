# Arquitetura inicial do ClassAtrium

## Responsabilidade

O ClassAtrium é o portal de descoberta e entrada. Ele não decide permissões por conta própria e não guarda senhas institucionais.

## Fluxo previsto

1. a pessoa chega ao ClassAtrium;
2. um provedor confiável autentica sua identidade;
3. o ClassClavis resolve o vínculo pseudonimizado;
4. o ClassClavis calcula as concessões válidas;
5. o ClassAtrium apresenta apenas as ferramentas e recursos autorizados;
6. ao abrir uma ferramenta, uma concessão curta acompanha a navegação.

## Limites entre ferramentas

- **ClassClavis:** identidade, papéis, licenças, concessões e auditoria;
- **ClassPuente:** integração operacional com Moodle e LTI;
- **ClassAtrium:** experiência de entrada e descoberta;
- **ferramentas Class:** execução da funcionalidade autorizada.

## Privacidade

O portal não deve receber textos de anotações, respostas avaliativas ou conteúdo privado. Deve trabalhar apenas com identidade mínima, nomes das ferramentas, escopos autorizados e metadados necessários à navegação.

## Estado da versão 0.1.0

Desde a versão `0.16.0`, a interface funcional solicita ao ClassClavis um lançamento para cada card. O servidor recalcula a licença, devolve a URL oficial e emite uma concessão curta. Essa proteção do fluxo não substitui a validação dentro de cada ferramenta nem torna privada uma origem pública estática.
