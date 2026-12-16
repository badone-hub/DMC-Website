(() => {
  const config = window.DMC_CONFIG || {};
  (config.books || []).forEach((book) => {
    const card = document.querySelector(`[data-book-id="${book.id}"]`);
    if (!card) return;
    const setText = (selector, value) => {
      const el = card.querySelector(selector); if (el && value) el.textContent = value;
    };
    setText('[data-book-number]', `${book.collection} · ${book.number}`);
    setText('[data-book-title]', book.title);
    setText('[data-book-subtitle]', book.subtitle);
    const image = card.querySelector('[data-book-cover]');
    const coverLink = card.querySelector('[data-book-cover-link]');
    const coverStatus = card.querySelector('[data-book-cover-status]');
    if (image && book.coverUrl) {
      image.src = book.coverUrl; image.alt = `Official cover — ${book.title}`;
      if (coverStatus) coverStatus.textContent = 'Official cover';
    }
    const links = card.querySelector('[data-book-links]');
    if (links) {
      links.replaceChildren();
      (book.storeUrls || []).filter(item => item.url).forEach((store) => {
        const a = document.createElement('a');
        a.className = 'btn btn-primary'; a.href = store.url; a.target = '_blank'; a.rel = 'noopener';
        a.textContent = store.label || 'Get this book'; links.append(a);
      });
      if (!(book.storeUrls || []).some(item => item.url)) {
        const note = document.createElement('span'); note.className = 'status-note';
        note.textContent = 'Verified purchase links will appear here when configured.';
        links.append(note);
      }
    }
    if (coverLink) {
      const firstStore = (book.storeUrls || []).find(item => item.url);
      if (firstStore) { coverLink.href = firstStore.url; coverLink.target = '_blank'; coverLink.rel = 'noopener'; }
      else { coverLink.removeAttribute('href'); coverLink.setAttribute('aria-disabled','true'); }
    }
  });
})();