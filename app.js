const language = document.querySelector('#language')
const designs = document.querySelectorAll('[data-design]')
const description = document.querySelector('meta[name="description"]')
const descriptions = {
  es: description.content,
  en: 'CV of Juan Gerardo Soriano Soto, a senior backend software engineer based in Monterrey, Mexico, specializing in Ruby on Rails, PostgreSQL, and API integrations.',
}
function render(lang) {
  document.documentElement.lang = lang
  description.content = descriptions[lang]
  const copy = profile[lang]
  const [experience, skills, education] = copy.headings
  language.textContent = lang === 'es' ? 'EN' : 'ES'
  document.querySelector('#print').textContent = copy.print
  const extended = document.body.dataset.length === 'extended'
  const jobs = extended ? [...copy.jobs, copy.internship] : copy.jobs
  const details = extended
    ? `
    <h2 class="details">${copy.detailHeading}</h2>
    ${copy.details.map(([title, text]) => `<article><h3>${title}</h3><p>${text}</p></article>`).join('')}
    <h2>${copy.earlier}</h2>`
    : ''
  document.querySelector('main').innerHTML = `
    <header><h1>${profile.name}</h1><strong>${copy.headline}</strong><address>${profile.location}
        <a href="mailto:${profile.email}">${profile.email}</a>
        <a href="https://${profile.linkedin}/">${profile.linkedin}</a>
        <a href="https://${profile.github}">${profile.github}</a>
        <a href="https://${profile.portfolio}">${profile.portfolio}</a>
      </address></header>
    <p class="summary">${copy.summary}</p>
    <section><h2>${experience}</h2>
      ${jobs
        .map(
          ([company, dates, role, bullets], index) => `
        ${index === 2 ? details : ''}
        <article><div><h3>${company}</h3><small>${dates}</small></div>
        <p>${role}</p>
        ${bullets.length ? '<ul>' + bullets.map((item) => '<li>' + item + '</li>').join('') + '</ul>' : ''}
        </article>`
        )
        .join('')}
    </section>
    <aside><section><h2>${skills}</h2><dl>
      ${profile.skills.map((group, i) => `<div><dt>${copy.labels[i]}</dt><dd>${group}</dd></div>`).join('')}
    </dl></section>
    <section><h2>${education}</h2><b>${profile.school}</b><p>${copy.degree}</p>
      <p>${copy.graduate}</p><p>${copy.subjects}</p>
    </section>
    <section><h2>${copy.languageHeading}</h2><p>${copy.languages}</p></section>
    ${extended ? `<section><h2>${copy.training}</h2><ul>${copy.courses.map((course) => `<li>${course}</li>`).join('')}</ul></section>` : ''}
    </aside>`
}
for (const button of designs) {
  button.onclick = () => {
    document.body.dataset.theme = button.dataset.design
    for (const option of designs) option.setAttribute('aria-pressed', option === button)
  }
}
const lengths = document.querySelectorAll('button[data-length]')
for (const button of lengths) {
  button.onclick = () => {
    document.body.dataset.length = button.dataset.length
    for (const option of lengths) option.setAttribute('aria-pressed', option === button)
    render(document.documentElement.lang)
  }
}
language.onclick = () => render(language.textContent.toLowerCase())
document.querySelector('#print').onclick = () => window.print()
render('es')
