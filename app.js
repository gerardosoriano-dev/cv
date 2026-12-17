const language = document.querySelector('#language')
const designs = document.querySelectorAll('[data-design]')
function render(lang) {
  document.documentElement.lang = lang
  const copy = profile[lang]
  const [experience, skills, education] = copy.headings
  language.textContent = lang === 'es' ? 'EN' : 'ES'
  document.querySelector('#print').textContent = copy.print
  document.querySelector('#draft').textContent = copy.draft
  document.querySelector('main').innerHTML = `
    <header><h1>${profile.name}</h1><strong>${profile.headline}</strong><p>${profile.stack}</p></header>
    <section><h2>${experience}</h2>
      ${copy.jobs.map(([company, dates, role, bullets]) => `
        <article><div><h3>${company}</h3><small>${dates}</small></div>
        <p>${role}</p>
        ${bullets.length ? '<ul>' + bullets.map(item => '<li>' + item + '</li>').join('') + '</ul>' : ''}
        </article>`).join('')}
    </section>
    <aside><section><h2>${skills}</h2><dl>
      ${profile.skills.map((group,i) => `<div><dt>${copy.labels[i]}</dt><dd>${group}</dd></div>`).join('')}
    </dl></section>
    <section><h2>${education}</h2><b>Universidad Autónoma de Nuevo León (UANL)</b><p>${copy.degree}</p></section></aside>`
}
for (const button of designs) {
  button.onclick = () => {
    document.body.dataset.theme = button.dataset.design
    for (const option of designs) option.setAttribute('aria-pressed', option === button)
  }
}
language.onclick = () => render(language.textContent.toLowerCase())
document.querySelector('#print').onclick = () => window.print()
render('es')
