# Guia de tradução e revisão de ORV Brasil

Este guia vale para a história principal e a continuação de *Ponto de Vista do Leitor Onisciente*. Antes de começar, leia o fim do capítulo anterior e o início do seguinte, se disponível. Para calibrar o tom, consulte [794](794.txt) (ação e emoção), [795](795.txt) (conversa entre escritores) e [796](796.txt) (humor do narrador).

## A voz que procuramos

Escreva como se a história tivesse nascido em português brasileiro contemporâneo. Leia o parágrafo em voz alta. Se você precisar voltar ao início da frase para entender quem fez o quê, reorganize a frase. Se o leitor já percebeu uma emoção pela fala ou pelo gesto, evite explicá-la de novo.

| Construção que merece uma segunda leitura | Uma possibilidade, dependendo da cena |
| --- | --- |
| Desatou a correr com todas as forças. | Começou a correr o mais rápido que podia. |
| Recusara a oferta e ficara ali. | Tinha recusado a oferta e ficado ali. |
| Ao ouvir aquelas palavras, ergui os olhos. | Quando ouvi aquilo, olhei pra cima. |
| A máscara de impassibilidade dele vacilou. | Ele tentou manter a mesma cara de sempre, mas dava pra ver que estava preocupado. |
| Não pude deixar de sorrir. | Acabei sorrindo. |

Use os exemplos como referência de ritmo. Trocar “para” por “pra” não resolve uma frase engessada. “Murmurou” pode ser a palavra certa se a voz mal sai. “Encarou” e “olhou” têm intensidades diferentes. Não apague metáforas, pausas, repetições intencionais ou frases importantes só para encurtar o texto.

- **Kim Dokja** narra o início da história principal como leitor. Preserve o humor seco e a diferença entre o que ele pensa e o que diz. Use “Três Maneiras de Sobreviver em um Mundo Arruinado” e a forma curta “Maneiras de Sobreviver”.
- **Lee Hakhyun** narra como um escritor que conversa com o leitor. Preserve a ironia, as autocorreções e o momento em que a piada cai. Confirme o ponto de vista quando a cena mudar.
- **Yoo Joonghyuk** costuma ser seco e direto. Respeite os silêncios. Não acrescente explicações às respostas curtas.
- **Lee Jihye** fala com espontaneidade. “Tá” e “pra” cabem na voz dela quando soam naturais. Evite gírias gratuitas ou regionais que mudem a personalidade.
- **Sistema, citações e entidades** têm registros próprios. Mantenha avisos impessoais, precisão em regras e números e o peso das passagens poéticas. Preserve censura, caixa, hesitações e tratamento coreano quando relevantes.

## Fonte e fidelidade

1. Traduza diretamente com GPT a partir do [texto inglês de referência](https://github.com/Bittu5134/ORV-Reader/tree/530a47cc8c806e4d30ab701ba8da51938305dec1/chapters/) até o capítulo 1068 e da [nova revisão a partir do 1069](https://github.com/Bittu5134/ORV-Reader/tree/7a2f24901eac8d3e082dcf67f24d8709bba1b4e9/chapters/cont/). Não use um tradutor automático externo ou offline para produzir o rascunho. Em revisões, consulte o inglês e os parágrafos vizinhos antes de mudar o sentido.
2. Confira sujeitos, negações, condição, tempo verbal, cronologia e quem está falando. Diferencie rodadas e versões do mesmo personagem. Não use conhecimento de capítulos futuros para antecipar uma revelação.
3. Se o inglês parecer truncado, procure a mesma fala, item ou regra em outra cena. Quando a dúvida persistir, preserve a ambiguidade e informe capítulo, linha e interpretação na entrega. Não invente detalhes para preencher lacunas.
4. Antes do commit, peça a outro agente que compare a tradução com a fonte e aponte omissões, inversões de sentido, inconsistências de voz e trechos literais. Confira as correções em contexto.

## Termos recorrentes

Procure o termo nos capítulos próximos antes de criar uma tradução. Use as grafias de nomes já estabelecidas, como Kim Dokja, Yoo Joonghyuk e Jaehwan. Mantenha sufixos e tratamentos como *-ssi*, *hyung* e *unnie* conforme a relação entre os personagens.

| Inglês | Português brasileiro |
| --- | --- |
| Star Stream / Nebula / Constellation | Fluxo Estelar / Nebulosa / Constelação |
| Incarnation / incarnation body | Encarnação / corpo de encarnação |
| Outer God / Nameless Things | Deus Exterior / Coisas Sem Nome |
| Fourth Wall / Story Imprint | Quarta Parede / Marca de História |
| Ways of Survival / The World After the Fall | Maneiras de Sobreviver / O Mundo Após a Queda |
| Demon King of Salvation / Secretive Plotter | Rei Demônio da Salvação / Conspirador Secreto |
| Demon-like Judge of Fire / Indescribable Distance | Juíza Demoníaca do Fogo / Distância Indescritível |
| Breaking the Sky Sword Saint / Monarch Slayer | Santa da Espada que Rompe o Céu / Matador de Monarcas |
| Recycling Center / Midday Tryst | Centro de Reciclagem / Encontro ao Meio-Dia |
| Fear Realm / Recorder of Fear / Time Fault | Reino do Medo / Cronista do Medo / Falha Temporal |
| Entrance Area / Middle Area / End Zone | Área de Entrada / Área Intermediária / Zona Final |
| Catastrophe / Disaster / Natural Disaster | Catástrofe / Desastre / Desastre Natural |

Os três últimos níveis são distintos. Se um personagem contradiz o sistema, confira a fonte antes de “corrigir” a fala.

## Formato e entrega

- Salve em UTF-8 como `capitulos/NNN.txt`. A primeira linha deve coincidir com o título em [indice.js](indice.js). Use a lista `novel` para a história principal (fonte `orv/chap_00001.txt`) e `sequel` para a continuação (fonte `cont/790.txt`). Ao incluir um capítulo, atualize o índice na ordem numérica e confira se a versão em `originalRoot` no [leitor](../reader.js) contém o arquivo inglês correspondente.
- **Uma linha física por linha da fonte.** O leitor compara por número de linha. Pode dividir uma frase em duas dentro da mesma linha. Preserve linhas vazias, inclusive no lugar de `<img>` e `<cover>`. Nunca reordene parágrafos.
- Preserve os prefixos `<!>` (sistema), `<&>` (citação), `<@>` (Constelação), `<#>` (Deus Exterior) e `<?>` (nota). Use `***` sozinho para a quebra de cena. Mantenha os delimitadores, como 「」, 【】, 『』, aspas curvas e colchetes. Não insira HTML nem traduza os símbolos ■ e □.
- Confira título, quantidade de linhas, posições dos marcadores, números, lacunas e última frase contra a fonte. No leitor, teste a comparação em trechos do começo, meio e fim, especialmente depois de imagens ou notas.
- Revise o diff. Faça um commit por capítulo e inclua apenas os arquivos relacionados. Não publique rascunhos ou dúvidas editoriais no corpo da história.
