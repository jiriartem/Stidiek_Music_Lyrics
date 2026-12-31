function openTrack(hash) {
  const target = document.getElementById(hash.slice(1));
  const article = target?.closest('article.track, article.album');
  if (!article) return;
  article.querySelector('details').open = true;
  target.scrollIntoView({block: 'start'});
}
window.addEventListener('hashchange', () => openTrack(location.hash));
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) openTrack(link.hash);
});
openTrack(location.hash);
const search = document.getElementById('buscar-indice');
const filter = document.getElementById('filtrar-indice');
const result = document.getElementById('indice-resultado');
const indexItems = Array.from(document.querySelectorAll('#indice li[data-category]'));
const categoryCounts = Object.fromEntries(
  Array.from(filter.options, option => [option.value, 0])
);
for (const item of indexItems) {
  const category = item.dataset.category;
  categoryCounts[category] = (categoryCounts[category] || 0) + 1;
}
categoryCounts.todas = indexItems.length;

const jamendoRecordings = new Set(
  Array.from(document.querySelectorAll('article.track a[href*="jamendo.com/track/"]'), link => {
    const path = new URL(link.href).pathname;
    return path.split('/')[2];
  })
);
const albumCount = document.querySelectorAll('article.album').length;
const spotifyRecordings = new Set(Array.from(document.querySelectorAll('article.track a[href*="open.spotify.com/track/"]'), link => new URL(link.href).pathname.split('/')[2]));
document.getElementById('total-letras').textContent = categoryCounts.letra;
document.getElementById('total-grabaciones').textContent = jamendoRecordings.size;
document.getElementById('total-spotify').textContent = spotifyRecordings.size;
document.getElementById('total-albumes').textContent = albumCount;
document.getElementById('albumes-cuenta').textContent = albumCount;
document.getElementById('resumen-catalogo').textContent =
  categoryCounts.todas + ' entradas · ' +
  categoryCounts.instrumental + ' instrumentales · ' +
  categoryCounts.pendiente + ' letras pendientes · ' +
  categoryCounts.recitado + ' recitados · ' +
  categoryCounts.verificar + ' por verificar';
for (const option of filter.options) {
  option.textContent += ' (' + categoryCounts[option.value] + ')';
}
function normalizeTitle(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
}
function filterIndex() {
  const query = normalizeTitle(search.value.trim());
  let visible = 0;
  for (const item of indexItems) {
    const matchesTitle = normalizeTitle(item.dataset.title).includes(query);
    const matchesCategory = filter.value === 'todas' || item.dataset.category === filter.value;
    item.hidden = !(matchesTitle && matchesCategory);
    if (!item.hidden) visible++;
  }
  result.textContent = visible + (visible === 1 ? ' entrada' : ' entradas') + ' de ' + indexItems.length;
}
search.addEventListener('input', filterIndex);
filter.addEventListener('change', filterIndex);
filterIndex();
