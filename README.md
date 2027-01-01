# ORV Brasil

[**maxmfonseca.github.io/orv**](https://maxmfonseca.github.io/orv) · [**orv-br.pages.dev**](https://orv-br.pages.dev) · [Reportar um problema](https://github.com/MaxMFonseca/orv/issues)

Leitor independente em português brasileiro para *Omniscient Reader’s Viewpoint*, de singNsong. Estão disponíveis **233 capítulos**, sendo **1 a 30** da história principal e **790 a 870** e **950 a 1071** da continuação.

[![Página inicial do ORV Brasil com o trem sob o céu estrelado](docs/inicio.jpg)](https://maxmfonseca.github.io/orv/)

## Como usar

- Busque um capítulo pelo número ou pelo título. Para retomar o último capítulo aberto, escolha **Continuar lendo**.
- Clique ou toque em um parágrafo para ver a versão em inglês logo abaixo. Repita o gesto para ocultá-la.
- Use **Abrir EN** para mostrar todos os trechos em inglês do capítulo, inclusive quando alguns já estiverem abertos. **Recolher EN** fecha todos de uma vez.
- Use **Marcar página** para guardar o capítulo nos marcadores e **Ampliar largura** para aumentar a área de leitura.
- Para sair do leitor, clique fora da janela, use o botão **×** ou pressione **Esc**.

![Capítulo 794 com o texto em inglês aberto abaixo do primeiro parágrafo em português](docs/leitor.jpg)

A comparação busca o texto em inglês no GitHub sob demanda e precisa de conexão. O último capítulo, os marcadores e as preferências ficam no navegador, em `localStorage`, sem sincronização entre dispositivos.

## Preferências de leitura

Abra a engrenagem na página inicial para escolher o tema **Claro**, **Creme**, **Azul** ou **Preto**, alterar a fonte e o tamanho do texto ou intensificar o desfoque do fundo. O padrão é Azul com fonte sem serifa.

Em **Estilos de texto**, cada categoria tem uma prévia e uma configuração independente.

| Categoria | Opções |
| --- | --- |
| Cartões do sistema | Simples, Faixa, Vidro celeste |
| Citações | Simples, Itálico, Cantos |
| Falas das Constelações | Simples, Faixa, Colchetes |
| Falas dos Deuses Exteriores | Simples, Faixa, Moldura |

O estilo **Vidro celeste** mantém os cartões azul-claros em todos os temas. Um brilho suave atravessa o fundo. A animação respeita a preferência do dispositivo por movimento reduzido.

## Executar localmente

O site é estático e dispensa instalação de dependências ou compilação. Com Git e Python 3 disponíveis, execute os comandos abaixo.

```sh
git clone https://github.com/MaxMFonseca/orv.git
cd orv
python3 -m http.server 8000 --bind 127.0.0.1
```

Abra [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Use o servidor HTTP porque o leitor carrega os capítulos com `fetch`. Para encerrá-lo, pressione **Ctrl+C**.

## Manutenção

| Arquivo | Função |
| --- | --- |
| [index.html](index.html) | Página inicial e estrutura do leitor |
| [reader.js](reader.js) | Navegação, busca, preferências e comparação com o inglês |
| [style.css](style.css) | Layout responsivo, temas e estilos de texto |
| [sky.js](sky.js) | Cenário animado em WebGL e Canvas, com suporte à redução de movimento |
| [capitulos/indice.js](capitulos/indice.js) | Números e títulos dos capítulos em ordem de leitura |
| [capitulos/](capitulos/) | Textos em português, um arquivo por capítulo |

O GitHub Pages publica a raiz da branch `main`. Ao alterar CSS ou JavaScript, atualize o parâmetro `?v=` do arquivo correspondente em `index.html` para evitar que o navegador reutilize uma versão anterior.

### Revisar um capítulo

Consulte o [guia de tradução e revisão](capitulos/AGENTS.md) para exemplos de estilo, vozes dos personagens e glossário.

A primeira linha de cada arquivo deve ser idêntica ao título em `capitulos/indice.js`. A comparação usa **o número da linha** na [revisão inglesa de referência](https://github.com/Bittu5134/ORV-Reader/tree/530a47cc8c806e4d30ab701ba8da51938305dec1/chapters/) até o capítulo 1068 e na [nova revisão a partir do 1069](https://github.com/Bittu5134/ORV-Reader/tree/7a2f24901eac8d3e082dcf67f24d8709bba1b4e9/chapters/cont/). Ao revisar, preserve as quebras de linha e as linhas vazias reservadas às ilustrações. Dividir ou juntar parágrafos pode deslocar todas as comparações seguintes.

| Marcador no início da linha | Significado |
| --- | --- |
| `<!>` | Mensagem do sistema |
| `<&>` | Citação |
| `<@>` | Fala de uma Constelação |
| `<#>` | Fala de um Deus Exterior |
| `<?>` | Nota |
| `***` | Separação de cenas |

Para sugerir uma correção, informe o número do capítulo, o trecho em português e a alteração proposta. Se a dúvida for de tradução, inclua também o trecho correspondente em inglês.

## Créditos e tradução

A obra original é de **singNsong**. Esta é uma **retradução não oficial do inglês para o português brasileiro**, baseada nos textos disponibilizados pelo [ORV Reader](https://github.com/Bittu5134/ORV-Reader), mantido por [Bittu5134](https://github.com/Bittu5134). Agradecemos aos tradutores e colaboradores da versão em inglês.

O site foi desenvolvido de forma independente. A tradução e a revisão foram feitas com GPT a partir da versão inglesa e podem conter erros de interpretação. O projeto não tem vínculo oficial com os autores ou a editora.
