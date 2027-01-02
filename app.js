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
function categoriesFor(item) {
  return (item.dataset.categories || item.dataset.category).split(/\s+/);
}
for (const item of indexItems) {
  for (const category of new Set(categoriesFor(item))) {
    categoryCounts[category] = (categoryCounts[category] || 0) + 1;
  }
}
categoryCounts.todas = indexItems.length;

const albumCount = document.querySelectorAll('article.album').length;
document.getElementById('albumes-cuenta').textContent = albumCount;
document.getElementById('resumen-catalogo').textContent =
  categoryCounts.todas + ' fichas en el índice · ' +
  categoryCounts.letra + ' con letra disponible · ' +
  categoryCounts.instrumental + ' instrumentales · ' +
  categoryCounts.pendiente + ' letras por recuperar · ' +
  categoryCounts.recitado + ' con versión recitada · ' +
  categoryCounts.verificar + ' por clasificar · ' +
  categoryCounts.poema + ' poemas. Las categorías pueden solaparse.';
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
    const matchesTitle = normalizeTitle([item.dataset.title, item.dataset.aliases || ''].join(' ')).includes(query);
    const matchesCategory = filter.value === 'todas' || categoriesFor(item).includes(filter.value);
    item.hidden = !(matchesTitle && matchesCategory);
    if (!item.hidden) visible++;
  }
  result.textContent = visible + (visible === 1 ? ' ficha' : ' fichas') + ' de ' + indexItems.length;
}
search.addEventListener('input', filterIndex);
filter.addEventListener('change', filterIndex);
filterIndex();
