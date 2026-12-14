// Keep the reading order and the five-day outline in one place.
// Modules without published topics appear as plain text.
const course = [
  ["Electrochemistry and CO₂ corrosion", [
    ["Electrochemistry from first principles", [
      ["index", "The corrosion cell"],
      ["potential", "Free energy and potential"],
      ["kinetics", "Mixed potential and polarization"],
      ["measurement", "Tafel slopes and inhibitors"],
      ["pitting", "Passive films and pitting"],
      ["pourbaix", "Pourbaix diagrams"],
      ["faraday", "Faraday’s law and wall loss"],
      ["tubing", "Production tubing example"]
    ]],
    ["CO₂ chemistry and sweet corrosion"],
    ["Factors affecting CO₂ corrosion"],
    ["Protective corrosion scales"]
  ]],
  ["Prediction and localized corrosion", [
    ["CO₂ corrosion prediction models"],
    ["Types of CO₂ corrosion"],
    ["Pitting corrosion in depth"],
    ["Engineering calculations and corrosion mitigation"]
  ]],
  ["Cracking and hydrogen damage", [
    ["Fundamentals of cracking"],
    ["Cracking mechanisms"],
    ["NACE MR0175 / ISO 15156"],
    ["Laboratory testing and qualification"]
  ]],
  ["Upstream materials selection", [
    ["Metallurgy of oilfield materials"],
    ["Casing and tubing materials selection"],
    ["Onshore pipeline materials selection"],
    ["Materials selection methodology"]
  ]],
  ["CCS corrosion and materials selection", [
    ["CO₂ thermodynamics and phase behavior"],
    ["CCS corrosion chemistry"],
    ["CO₂ transportation pipelines"],
    ["CCS injection wells"],
    ["Integrated engineering project"]
  ]]
];

const page = location.pathname.split('/').pop() || 'index.html';
const outline = document.querySelector('#outline');
const menu = document.querySelector('#menu');

course.forEach(([day, modules], d) => {
  const group = document.createElement('details');
  group.className = 'day';
  group.innerHTML = '<summary>Day ' + (d + 1) + ' · ' + day + '</summary>';
  let planned = false;
  modules.forEach(([title, topics], m) => {
    const block = document.createElement('div');
    block.className = 'module';
    const number = (d + 1) + '.' + (m + 1);
    block.textContent = number + ' ' + title;
    if (topics) {
      const list = document.createElement('ol');
      for (const [slug, label] of topics) {
        const link = document.createElement('a');
        link.href = slug + '.html';
        link.textContent = label;
        if (page === slug + '.html') {
          group.open = true;
          link.setAttribute('aria-current', 'page');
        }
        list.appendChild(document.createElement('li')).append(link);
      }
      block.append(list);
    } else {
      if (!planned) {
        const heading = document.createElement('small');
        heading.textContent = 'Planned modules';
        group.append(heading);
        planned = true;
      }
      block.classList.add('planned');
    }
    group.append(block);
  });
  outline.append(group);
});

// Preserve bookmarks from the original single-page module.
function followBookmark() {
  if (page !== 'index.html') return;
  const id = location.hash.slice(1);
  const target = id === 'resources' ? 'tubing' : id;
  const match = [...outline.querySelectorAll('a')].find(a => a.getAttribute('href') === target + '.html');
  if (match && target !== 'index') location.replace(match.href + (id === 'resources' ? '#resources' : ''));
}
followBookmark();
window.addEventListener('hashchange', followBookmark);

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.click();
    menu.focus();
  }
});

const links = [...outline.querySelectorAll('a')];
const current = links.findIndex(a => a.getAttribute('href') === page);
const pager = document.querySelector('.pager');
for (const [rel, offset, label] of [['prev', -1, '← Previous'], ['next', 1, 'Next →']]) {
  const neighbour = links[current + offset];
  const control = document.createElement(neighbour ? 'a' : 'button');
  control.setAttribute('rel', rel);
  control.textContent = label;
  if (neighbour) {
    control.href = neighbour.getAttribute('href');
    control.title = neighbour.textContent;
  } else {
    control.disabled = true;
  }
  pager.append(control);
}
document.querySelector('main').append(pager.cloneNode(true));

// KaTeX 0.19.1 with mhchem, loaded locally along with its WOFF2 fonts.
renderMathInElement(document.querySelector('article'));
