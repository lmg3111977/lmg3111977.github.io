const $ = selector => document.querySelector(selector)
const title = document.title
const tags = p => p.stack.map(t => `<span>${t}</span>`).join('')
const cover = p => `<img src="assets/${p.image}" alt="${p.alt}">`
const categories = ['전체', ...new Set(projects.map(p => p.category))]
function filter(category) {
  const list = projects.filter(p => category === '전체' || p.category === category)
  $('sup').textContent = list.length
  for (const b of $('#filters').children) b.setAttribute('aria-pressed', b.textContent === category)
  $('#grid').innerHTML = list.map(p => `
    <a class="card" href="#project/${p.id}">
      <div class="cover">${cover(p)}</div>
      <h3>${p.title} <span aria-hidden="true">↗</span></h3>
      <p>${p.summary}</p><div class="tags">${tags(p)}</div>
    </a>`).join('')
}
for (const category of categories) {
  const b = document.createElement('button')
  b.textContent = category
  b.onclick = () => filter(category)
  $('#filters').append(b)
}
filter('전체')

function route() {
  const p = projects.find(item => location.hash === '#project/' + item.id)
  $('#home').hidden = !!p
  const detail = $('#detail')
  detail.hidden = !p
  document.title = p ? p.title + ' | 로봇 엔지니어 포트폴리오' : title
  if (!p) {
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0,0)
    return
  }
  detail.innerHTML = `
    <a href="#projects">← 프로젝트 목록</a>
    <h1 tabindex="-1">${p.title}</h1><p>${p.summary}</p>
    <div class="tags">${tags(p)}</div>
    ${p.role ? '<p class="role">'+p.role+'</p>' : ''}
    ${cover(p)}
    ${p.image.endsWith(".svg") ? "<small>프로젝트 설명용 일러스트</small>" : ""}
    ${p.sections.map(([heading, body]) => `<h2>${heading}</h2><p>${body}</p>`).join('')}
    ${p.screenshot ? `<img src="assets/${p.screenshot}" alt="${p.title} 실행 화면">` : ''}
    ${p.repo ? `<a class="cta" href="https://github.com/lmg3111977/${p.repo}">공개 저장소 보기 ↗</a>` : ''}
    <a class="back" href="#projects">← 프로젝트 목록</a>`
  $('#detail h1').focus({preventScroll:true})
  window.scrollTo(0,0)
}
window.addEventListener('hashchange', route)
route()
function setTheme(dark) {
  document.body.classList.toggle('night',dark)
  $('#theme').setAttribute('aria-label',dark ? '밝은 테마로 변경' : '어두운 테마로 변경')
  $('#theme svg').innerHTML = dark
    ? '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'
    : '<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>'
}
$('#theme').onclick = () => {
  const dark = !document.body.classList.contains('night')
  setTheme(dark)
  try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch {}
}
try { setTheme(localStorage.getItem('theme') === 'dark') } catch {}

