# Data model: superfícies do cabeçalho tocadas pelo CQ-018

Não há entidade persistida. O que muda é a cor e um ícone de superfícies que a spec 012 já desenhou.

## Superfícies

| Superfície | Onde aparece | Cor / ícone depois desta feature | O que não muda |
| --- | --- | --- | --- |
| Título «Cão Quixote» | Barra creme, topo ≥ 1024 px; barra fina em ≥ 1440 px (nome visível); também no celular e no nome só para leitor de tela entre 1024 e 1439 px rolado | `#0F2A48` em repouso, visita já feita, ponteiro e foco, sem tarja pêssego atrás | Imagem do logo, tamanho, subtítulo `#A13C0D`, frases marcadas do hero e do megafone |
| «Quero doar livros» da faixa | Faixa marinho, topo, ≥ 1024 px | Texto `#FFFFFF` nesses mesmos estados; fundo `#D35013` | Coração, destino da página de doar livros, altura 36 px, rótulo |
| «Doe via PIX» da faixa | Mesma faixa | Texto e borda `#F8CE99`, fundo transparente, nesses mesmos estados | Destino da página de PIX, rótulo |
| Botão «Doar» | Barra fina, ≥ 1024 px, com JavaScript | Coração e seta continuam | Cor laranja, rótulo, comportamento de abrir |
| Item «Doar livros» do painel | Painel aberto a partir desse botão | Sem ícone de coração | Título, linha «Livros parados viram cuidado», destino |
| Item «Doar via PIX» do painel | Mesmo painel | Sem coração (já não tinha) | Destino e textos |

## Estados do link

Para as três cores (título, livros da faixa, PIX da faixa) os estados link nunca visitado, já visitado, hover, foco e ativo usam a mesma cor. Não há quarto tom.

## Fora do modelo

Rodapé, admin, menu mobile além de herdar o marinho do título, coração da faixa e do menu do celular, alturas, ordem dos links e scripts de rolagem.
