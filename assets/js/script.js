document.addEventListener('DOMContentLoaded', () => {
    // 1. Botão "Voltar ao Topo"
    const topBtn = document.createElement('button');
    topBtn.id = 'backToTop';
    topBtn.title = 'Voltar ao topo';
    topBtn.setAttribute('aria-label', 'Voltar ao topo');
    topBtn.innerHTML = '↑';
    document.body.appendChild(topBtn);

    window.addEventListener('scroll', () => {
        topBtn.style.display = window.scrollY > 280 ? 'flex' : 'none';
    });

    topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 2. Lightbox para ampliar imagens (capas, artworks e ilustrações das músicas)
    const zoomableImages = document.querySelectorAll('.media-wrapper img, .artwork-card img, .hero-showcase img');
    if (zoomableImages.length > 0) {
        const modal = document.createElement('div');
        modal.className = 'lightbox-modal';
        const modalImg = document.createElement('img');
        const modalCaption = document.createElement('p');
        modalCaption.className = 'lightbox-caption';
        modal.appendChild(modalImg);
        modal.appendChild(modalCaption);
        document.body.appendChild(modal);

        zoomableImages.forEach(img => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', () => {
                modalImg.src = img.src;
                const text = img.title || img.alt || 'Imagem ampliada';
                modalImg.alt = text;
                modalCaption.textContent = text;
                modal.classList.add('active');
            });
        });

        modal.addEventListener('click', () => {
            modal.classList.remove('active');
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
            }
        });
    }

    // 3. Pesquisa e Filtro por Categoria na Tracklist
    const searchInput = document.getElementById('trackSearch');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const trackItems = document.querySelectorAll('.tracklist li');
    const emptyMsg = document.getElementById('emptySearch');

    if (trackItems.length > 0) {
        let activeCategory = 'all';

        const filterTracks = () => {
            const term = searchInput ? searchInput.value.toLowerCase().trim() : '';
            let visibleCount = 0;

            trackItems.forEach(li => {
                const text = li.textContent.toLowerCase();
                const category = li.dataset.category || 'all';
                const matchesText = text.includes(term);
                const matchesCat = activeCategory === 'all' || category === activeCategory;

                if (matchesText && matchesCat) {
                    li.style.display = '';
                    visibleCount++;
                } else {
                    li.style.display = 'none';
                }
            });

            if (emptyMsg) {
                emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        };

        if (searchInput) {
            searchInput.addEventListener('input', filterTracks);
        }

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeCategory = btn.dataset.filter;
                filterTracks();
            });
        });
    }

    // 4. Controles nas Páginas de Músicas (Recolher/Expandir, Copiar Letra e Tamanho da Fonte)
    const lyricsBox = document.querySelector('.lyrics-box');
    if (lyricsBox) {
        const toggleBtn = document.getElementById('toggleLyrics');
        const copyBtn = document.getElementById('copyLyrics');
        const fontIncBtn = document.getElementById('fontIncrease');
        const fontDecBtn = document.getElementById('fontDecrease');
        let currentFontSize = 1.08;

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const isCollapsed = lyricsBox.classList.toggle('collapsed');
                toggleBtn.textContent = isCollapsed ? 'Expandir letra' : 'Recolher letra';
            });
        }

        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(lyricsBox.textContent.trim());
                    const original = copyBtn.textContent;
                    copyBtn.textContent = 'Letra copiada!';
                    setTimeout(() => { copyBtn.textContent = original; }, 2000);
                } catch (err) {
                    alert('Não foi possível copiar a letra automaticamente.');
                }
            });
        }

        if (fontIncBtn) {
            fontIncBtn.addEventListener('click', () => {
                if (currentFontSize < 1.45) {
                    currentFontSize = +(currentFontSize + 0.1).toFixed(2);
                    lyricsBox.style.fontSize = currentFontSize + 'rem';
                }
            });
        }

        if (fontDecBtn) {
            fontDecBtn.addEventListener('click', () => {
                if (currentFontSize > 0.88) {
                    currentFontSize = +(currentFontSize - 0.1).toFixed(2);
                    lyricsBox.style.fontSize = currentFontSize + 'rem';
                }
            });
        }
    }

    // 5. Aviso amigável se o ficheiro de áudio não existir na pasta assets/audios/
    const audioEl = document.querySelector('audio');
    if (audioEl) {
        const sourceEl = audioEl.querySelector('source');
        const noticeEl = document.querySelector('.audio-notice');
        if (sourceEl && noticeEl) {
            sourceEl.addEventListener('error', () => {
                noticeEl.style.display = 'block';
            });
        }
    }
});
