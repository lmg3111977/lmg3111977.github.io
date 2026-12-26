const $ = selector => document.querySelector(selector)
const title = document.title
const colors = { in: ['#efb92e', '#b98a14'], think: ['#2f6fb4', '#1d4c82'], safe: ['#cc4a33', '#94301f'], out: ['#f6f9f8', '#b9c7c9'] }
const picture = (p, alt) => `<img src="assets/${p.image}" alt="${alt}" style="object-position:${p.at || '50% 50%'}">`

$('#projects').innerHTML = projects.map(p => `
  <a class="tile" href="#project/${p.id}">${picture(p, '')}<h2>${p.title}</h2><span>${p.summary}</span></a>`).join('')

// 돌아올 때 이 작품 자리로 가도록 지금 방문 기록에 남긴다.
$('#projects').onclick = e => {
  const tile = e.target.closest('a')
  if (tile) history.replaceState({ tile: tile.hash }, '')
}

let current, gap, frame
const stage = $('#stage')
// 판 네 장을 비스듬히 쌓는다. 그림은 작품을 열 때 한 번 만들고, 펼칠 때는 위치만 옮긴다.
function build({ layers, image, at = '50% 50%' }) {
  const crop = at.split(' ').map((v, i) => 'xY'[i] + ['Min', 'Mid', 'Max'][Math.round(parseFloat(v) / 50)]).join('')
  const plates = layers.map(([kind, motif], i) => `<g data-i="${i}">
    <path d="M-138 62L0 124L138 62v14L0 138L-138 76Z" fill="${colors[kind][1]}" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <g transform="matrix(.69 .31 -.69 .31 0 0)"><rect width="200" height="200" fill="${colors[kind][0]}"/>
    ${motif === '@' ? `<image href="assets/${image}" width="200" height="200" preserveAspectRatio="${crop} slice"/>` : motifs[motif]}
    <rect class="edge" width="200" height="200" fill="none" stroke="${K}"/></g></g>`)
  const lines = '<path class="line" stroke="currentColor" stroke-width="1.5" stroke-dasharray="7 5"/>'
  stage.innerHTML = `<svg aria-hidden="true">${plates.reverse().join(lines)}</svg>` +
    layers.map((l, i) => `<button data-i="${i}"><b>${l[2]}</b><span>${l[3]}</span></button>`).join('')
  select(0)
}
function select(index) {
  stage.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === index))
  stage.querySelectorAll('svg > g').forEach(g => g.querySelector('.edge').setAttribute('stroke-width', +g.dataset.i === index ? 6 : 2))
}
// gap은 0(조립)부터 100(분해)까지다.
function setGap(value) {
  gap = value
  $('#gap').value = value
  const height = stage.clientHeight, width = stage.clientWidth * (matchMedia('(max-width: 480px)').matches ? .44 : .48)
  const scale = Math.min(1, width / 290), plate = 124 * scale, step = 18 + gap * .98
  const buttons = stage.querySelectorAll('button'), last = buttons.length - 1
  const top = i => (height - plate - step * last - 14) / 2 + i * step
  const svg = stage.querySelector('svg')
  svg.setAttribute('viewBox', `${-width / 2} 0 ${width} ${height}`)
  svg.style.width = width + 'px'
  svg.querySelectorAll('g[data-i]').forEach(g => g.setAttribute('transform', `translate(0 ${top(+g.dataset.i)}) scale(${scale})`))
  // 선은 아래쪽 판부터 놓여 있다.
  svg.querySelectorAll('.line').forEach((line, k) => {
    const from = top(last - 1 - k) + plate / 2 + 14 * scale, x = 138 * scale
    line.setAttribute('d', [-x, x].map(v => `M${v} ${from}V${from + step - 14 * scale}`).join(''))
  })
  buttons.forEach((b, i) => { b.style.top = top(i) + plate / 2 + 5 + 'px' })
  stage.classList.toggle('closed', gap < 62)
}
function stop() { cancelAnimationFrame(frame); frame = 0 }
function open(from) {
  stop()
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setGap(100)
  const start = performance.now()
  const move = now => {
    const t = Math.min(1, Math.max(0, now - start) / 700)
    setGap(100 - (100 - from) * (1 - t) ** 3)
    frame = t < 1 ? requestAnimationFrame(move) : 0
  }
  move(start)
}
stage.onclick = e => {
  const part = e.target.closest('[data-i]')
  if (!part) return
  select(+part.dataset.i)
  // 접혀 있으면 이름표가 안 보이므로 펼친다.
  if (!frame && gap < 62) open(gap)
}
$('#gap').oninput = e => { stop(); setGap(+e.target.value) }
window.addEventListener('resize', () => { if (current) setGap(gap) })

function route() {
  const last = current
  const p = current = projects.find(item => location.hash === '#project/' + item.id)
  stop()
  $('#home').hidden = !!p
  $('#detail').hidden = !p
  document.title = p ? p.title + ' | 로봇 엔지니어 포트폴리오' : title
  if (!p) {
    // 작품을 보고 돌아오면 그 작품 자리로 간다.
    const tile = last && (history.state?.tile || (location.hash === '#projects' && '#project/' + last.id))
    if (tile) document.querySelector(`.tile[href="${tile}"]`).focus()
    else if (['#projects', '#about'].includes(location.hash)) $(location.hash).scrollIntoView()
    else window.scrollTo(0, 0)
    return
  }
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  $('#next').textContent = '다음 작품: ' + next.title
  $('#next').href = '#project/' + next.id
  $('#info').innerHTML = `
    <h1 tabindex="-1">${p.title}</h1><p>${p.summary}</p>
    <p class="role">${p.stack.join(', ')}${p.role ? '<br>' + p.role : ''}</p>
    ${p.repo ? `<p><a href="https://github.com/lmg3111977/${p.repo}">공개 저장소 보기</a></p>` : ''}
    ${picture(p, p.alt)}
    ${p.note ? `<p class="role">${p.note}</p>` : ''}`
  $('#sections').innerHTML = p.sections.map(([heading, body]) => `<section><h2>${heading}</h2><p>${body}</p></section>`).join('')
  build(p)
  open(0)
  $('#info h1').focus({ preventScroll: true })
  window.scrollTo(0, 0)
}
window.addEventListener('hashchange', route)
route()

function setTheme(dark) {
  document.documentElement.classList.toggle('night', dark)
  $('#theme').textContent = dark ? '밝게' : '어둡게'
  $('#theme').setAttribute('aria-label', $('#theme').textContent + ', 화면 테마 바꾸기')
}
$('#theme').onclick = () => {
  const dark = !document.documentElement.classList.contains('night')
  setTheme(dark)
  try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch {}
}
let saved
try { saved = localStorage.getItem('theme') } catch {}
setTheme(saved === 'dark')
