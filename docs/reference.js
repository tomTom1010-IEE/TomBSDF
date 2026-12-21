const search = document.querySelector('#parameter-search');
const select = document.querySelector('#shader-filter');
const output = document.querySelector('#result-count');
const sections = [...document.querySelectorAll('[data-parameter-shader]')];
function filter() {
  const query = search.value.trim().toLowerCase();
  const exactCategory = query === 'reflections';
  let count = 0;
  for (const section of sections) {
    let visible = 0;
    const selected = !select.value || section.dataset.parameterShader === select.value;
    for (const group of section.querySelectorAll('[data-parameter-group]')) {
      const category = group.querySelector('h3').textContent.toLowerCase();
      const categoryMatch = exactCategory ? category === query : category.includes(query);
      let inGroup = 0;
      for (const row of group.querySelectorAll('[data-parameter]')) {
        row.hidden = !selected || (!categoryMatch && (exactCategory || !row.textContent.toLowerCase().includes(query)));
        if (!row.hidden) inGroup++;
      }
      group.hidden = inGroup === 0;
      visible += inGroup;
    }
    section.hidden = visible === 0;
    count += visible;
  }
  output.textContent = `${count} matching parameter${count === 1 ? '' : 's'}`;
}
search.addEventListener('input', filter);
select.addEventListener('change', filter);
function openCategory() {
  search.value = location.hash === '#reflections' ? 'Reflections' : '';
  filter();
}
window.addEventListener('hashchange', openCategory);
document.querySelector('a[href="Reference.html#reflections"]').addEventListener('click', () => {
  if (location.hash === '#reflections') openCategory();
});
openCategory();
