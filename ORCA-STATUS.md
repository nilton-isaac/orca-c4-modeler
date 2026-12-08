# C4 Modeler para Orca — versão experimental

O editor visual é baseado no C4Hero (https://github.com/c4hero/c4hero), sob licença Apache 2.0; créditos e condições constam em LICENSE e NOTICE. A integração está em orca-editor/, vite.orca.config.ts, orca-plugin.json e templates/modelo.c4model. Execute npm ci e npx vite build --config vite.orca.config.ts para gerar o editor.

No Orca, use o botão de nova aba e escolha Novo modelo C4. Edite e salve pelo Orca. A interface está em inglês.

O arquivo .c4model é JSON com a DSL Structurizr no campo dsl e posicionamento em layout. É um formato experimental: não abre .dsl diretamente e não suporta !include. Para usar a DSL em outras ferramentas, extraia o campo dsl; o posicionamento fica no campo layout. Nem todas as construções externas da DSL foram testadas. O modo somente leitura não é suportado.

Validação: manifesto e abertura visual no Orca; teste em navegador com API do documento simulada moveu um elemento, serializou e reabriu o modelo com o layout. A gravação e reabertura pela interface real do Orca ainda não foram automatizadas. Preserve cópias de documentos importantes enquanto essa versão é avaliada.

Convenção de nível 4: visões de componentes cujo título começa com “Nível 4”, “Nivel 4”, “Level 4” ou “L4” são apresentadas como L4 em “Código (visão adaptada)”. Internamente continuam sendo visões de componentes: isso não cria hierarquia de código nem altera a semântica da DSL. Renomear o título remove essa identificação.

Navegação experimental: um componente com a propriedade de modelo `orca.drillView` apontando para a chave de uma visão de componentes existente recebe uma lupa para abrir a visão. Exemplo: `scriptCadastro` aponta para `CadastroFuncoes`. O vínculo ainda deve ser configurado nas propriedades do componente ou no campo DSL; não existe seletor dedicado para criá-lo. A visão continua sendo uma visão de componentes na DSL.

O seletor de visões tem busca por título e chave. Visões de inventário com chaves terminadas em PaginaNN exibem botões de página anterior e próxima. Inventários extraídos automaticamente indicam a localização no arquivo; relações marcadas como referência textual ainda exigem confirmação.

Em modelos grandes, o seletor de visões renderiza inicialmente 60 resultados e permite pesquisar ou mostrar mais. Isso limita o DOM do menu; a carga inicial e a serialização do documento ainda dependem do tamanho do modelo.
