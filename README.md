# Projeto "Weird Al" Yankovic — Poodle Hat (v2)

Site temático dedicado ao 11.º álbum de estúdio de **"Weird Al" Yankovic**, *Poodle Hat* (2003), construído com **HTML5 semântico**, **CSS3 responsivo** e **JavaScript puro (Vanilla JS)**.

## Estrutura de Pastas

```text
ProjetoWeirdAl_PoodleHat/
├── index.html                   # Página inicial com destaque do álbum e navegação rápida
├── README.md                    # Documentação do projeto
└── assets/
    ├── audios/                  # Ficheiros MP3 das 12 faixas (01 a 12)
    ├── css/
    │   └── style.css            # Folha de estilos unificada (tema NYC Subway / Poodle Hat)
    ├── img/                     # Capas, contracapa, disco e ilustrações das 12 faixas
    ├── js/
    │   └── script.js            # Interatividade (pesquisa, filtros, lightbox, letras e topo)
    └── links/
        ├── main/
        │   ├── artwork.html     # Galeria de arte em grelha com zoom interativo
        │   ├── sobre.html       # História, contexto e ficha técnica do álbum
        │   └── tracklist.html   # Lista interativa das 12 faixas com pesquisa e filtros
        └── songs/               # Páginas individuais das 12 músicas com letra e player
```

## Melhorias Implementadas

- **Arquitetura Modular (HTML + CSS + JS):** Eliminação completa de estilos inline e atributos obsoletos (`bgcolor`, `<font>`, `<center>`), centralizando o visual em `assets/css/style.css` e o comportamento em `assets/js/script.js`.
- **Identidade Visual Temática:** Barra de navegação superior fixa (*sticky*), emblemas inspirados nas linhas do metrô de Nova Iorque (`P-O-O-D-L-E H-A-T`), cartões translúcidos com `backdrop-filter` e tipografia de alto contraste.
- **Tracklist Interativa:** Pesquisa em tempo real por título ou artista original, filtros por categoria (*Paródias*, *Originais & Pastiches*, *Polka Medley*), etiquetas de estilo e duração de cada faixa.
- **Leitor de Letras Avançado:** Controlos para aumentar/diminuir o tamanho da fonte (`A+` / `A-`), recolher/expandir letras longas, copiar a letra para a área de transferência e navegar diretamente entre **Faixa Anterior** e **Próxima Faixa**.
- **Galeria com Lightbox:** Ampliação em ecrã inteiro ao clicar na capa do álbum, artes do CD ou ilustrações de qualquer música.
