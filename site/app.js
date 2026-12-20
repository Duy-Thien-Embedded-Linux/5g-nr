import { modulesA } from './content-a.js'
import { modulesB } from './content-b.js'
import { icon, folder } from './icons.js'
import { network } from './network.js'
import { downlink } from './downlink.js'
import { uplink } from './uplink.js'
import { terms, specURL } from './reference.js'
import { labs } from './labs.js'

const chapters = [...modulesA, ...modulesB]
const lessons = chapters.flatMap((chapter) =>
  chapter.lessons.map((lesson, index) => ({ ...lesson, chapter, index }))
)
const $ = (selector) => document.querySelector(selector)
const colors = [
  '#ffac77',
  '#f6d575',
  '#a5d4ac',
  '#9dc7f1',
  '#c2aff2',
  '#efa7bc',
  '#f6b786',
  '#9fdacb',
  '#adc1f0',
  '#edcf7e',
  '#c9b0e7',
  '#a9cda1',
]
const modes = ['learn', 'playground', 'practice', 'reference']
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const small = matchMedia('(max-width: 1110px)')
const saved = readProgress()
const completed = new Set(saved.completed || [])
const expanded = new Set()
let mode, lesson, step
let lang = saved.lang === 1 ? 1 : 0
let dark = saved.dark === true
let paused = reduced.matches
let zoom = 1
let answer = null
let params = {}
let engineeringOpen = false

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem('nr-visualized')) || {}
  } catch {
    return {}
  }
}
function save() {
  try {
    localStorage.setItem(
      'nr-visualized',
      JSON.stringify({
        completed: [...completed],
        lang,
        dark,
        last: saved.last,
      })
    )
  } catch {
    /* Learning also works with storage disabled. */
  }
}
const tr = (en, vi) => (lang ? vi : en)
const local = (pair) => pair[lang]
const num = (n) => String(n).padStart(2, '0')
const attr = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const normalized = (value) =>
  value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replaceAll('đ', 'd')
    .replace(/[^a-z0-9]/g, '')
function iconButton(action, image, title, extra = '') {
  return `<button class="icon-btn" data-action="${action}" aria-label="${title}" title="${title}" ${extra}>${icon(image)}</button>`
}
function href(item, n = 0, section = mode) {
  return `#/${section}/${item.id}/${n + 1}`
}
function go(item, n = 0, section = mode) {
  const hash = href(item, n, section)
  if (hash === location.hash) route()
  else location.hash = hash
}
function route() {
  const [, section, id, n] = (location.hash || saved.last || '').split('/')
  const target = lessons.find((item) => item.id === id) || lessons[0]
  const nextMode = modes.includes(section) ? section : 'learn'
  if (lesson !== target || mode !== nextMode) {
    params = {}
    engineeringOpen = false
  }
  lesson = target
  mode = nextMode
  step = Number.isInteger(Number(n)) ? Math.min(lesson.steps.length, Math.max(0, Number(n) - 1)) : 0
  if (mode === 'playground' && step === lesson.steps.length) step = 0
  answer = null
  if (mode === 'learn') saved.last = href(lesson, step)
  expanded.add(lesson.chapter.id)
  document.body.classList.remove('menu-open', 'wide')
  zoom = 1
  save()
  render()
  window.scrollTo(0, 0)
  const active = $('.lesson.active')
  const list = $('.tree')
  if (
    active &&
    (active.offsetTop < list.scrollTop ||
      active.offsetTop + active.offsetHeight > list.clientHeight + list.scrollTop)
  )
    list.scrollTop = active.offsetTop - list.clientHeight / 2
}
function renderHeader() {
  const names = [
    tr('Learn', 'Học'),
    tr('Playground', 'Thử nghiệm'),
    tr('Practice', 'Luyện tập'),
    tr('Reference', 'Tra cứu'),
  ]
  const icons = ['book', 'lab', 'practice', 'library']
  const menuLabel = tr('Course outline', 'Mục lục')
  $('.topbar').innerHTML = `
    <div class="brand-row">
      ${iconButton('menu', 'menu', menuLabel)}
      <a href="${href(lessons[0], 0, 'learn')}" class="brand"><img src="radio.svg" width="36" height="36" alt="">5G NR Visualized</a>
    </div>
    <nav>${modes
      .map((name, i) => {
        const destination =
          name === 'playground'
            ? href(lesson, labs[lesson.id][0], name)
            : href(lesson, Math.min(step, 4), name)
        return `<a href="${destination}" ${name === mode ? 'aria-current="page"' : ''}>${icon(icons[i])}${names[i]}</a>`
      })
      .join('')}</nav>
    <div class="tools">
      <button class="search-open" data-action="search" aria-label="${tr('Search', 'Tìm kiếm')}">${icon('search', 17)}<span>${tr('Search lessons', 'Tìm bài học')}</span><kbd>Ctrl K</kbd></button>
      <button data-action="language" aria-label="${tr('Switch to Vietnamese', 'Chuyển sang tiếng Anh')}" title="${tr('Tiếng Việt', 'English')}">${icon('globe', 17)}${lang ? 'VI' : 'EN'}${icon('down', 13)}</button>
      ${iconButton('theme', dark ? 'sun' : 'moon', dark ? tr('Light mode', 'Chế độ sáng') : tr('Dark mode', 'Chế độ tối'))}
    </div>`
}
function renderOutline() {
  const scroll = $('.tree')?.scrollTop || 0
  const progress = lessons.filter((l) => completed.has(l.id)).length
  $('.sidebar').innerHTML = `
    <div class="outline-head"><h2 class="overline">${tr('Course outline', 'Mục lục khóa học')}</h2>
      ${iconButton('menu', 'panel', tr('Close outline', 'Đóng mục lục'))}
    </div>
    <div class="tree">${chapters
      .map((chapter) => {
        const open = expanded.has(chapter.id)
        const done = chapter.lessons.every((item) => completed.has(item.id))
        return `<button class="chapter" data-chapter="${chapter.id}" aria-expanded="${open}">
        ${icon(open ? 'down' : 'right', 14)}${folder(colors[chapter.id - 1], open)}
        <span>${num(chapter.id)}. ${local(chapter.title)}</span>${done ? icon('check', 15) : ''}
      </button>
      ${
        open
          ? `<div class="branch">${chapter.lessons
              .map((item) => {
                const active = item.id === lesson.id && mode !== 'reference'
                const section = mode === 'reference' ? 'learn' : mode
                const start = section === 'playground' ? labs[item.id][0] : 0
                return `<a class="lesson ${active ? 'active' : ''}" href="${href(item, start, section)}" ${active ? 'aria-current="location"' : ''}>
          <span class="lesson-dot ${completed.has(item.id) ? 'done' : ''}">${completed.has(item.id) ? icon('check', 11) : ''}</span>
          ${local(item.title)}</a>`
              })
              .join('')}</div>`
          : ''
      }`
      })
      .join('')}</div>
    <div class="progress"><div><strong>${tr('Your progress', 'Tiến độ của bạn')}</strong><span class="mono">${progress} / ${lessons.length}</span></div>
    <progress max="${lessons.length}" value="${progress}"></progress></div>`
  $('.tree').scrollTop = scroll
}
function render() {
  document.documentElement.lang = lang ? 'vi' : 'en'
  document.documentElement.classList.toggle('dark', dark)
  document.title =
    (mode === 'reference' ? tr('Reference', 'Tra cứu') : local(lesson.title)) + ' · 5G NR Visualized'
  renderHeader()
  renderOutline()
  if (mode === 'reference') return renderReference()
  const chapter = lesson.chapter
  const quiz = mode === 'practice' || step === lesson.steps.length
  $('#main').innerHTML = `
    <div class="lesson-header">
      <div class="crumbs mono">
        <button data-action="show-chapter">${num(chapter.id)}. ${local(chapter.title)}</button>
        ${icon('right', 14)}
        ${mode === 'practice' ? tr('Practice', 'Luyện tập') : tr('Lesson ' + (lesson.index + 1) + ' of 2', 'Bài ' + (lesson.index + 1) + '/2')}
      </div>
      <h1>${local(lesson.title)}</h1>
      <p>${local(lesson.summary)}</p>
    </div>
    <div class="workbench ${mode}">
      <div class="scene-panel">
        <div id="scene"></div>
        ${mode === 'practice' ? '' : timeline()}
      </div>
      <article id="explanation" aria-live="polite"></article>
    </div>`
  renderScene()
  if (quiz) renderQuiz()
  else renderStep()
}
function timeline() {
  const captions = [tr('Overview', 'Tổng quan'), 'UE', 'gNB', '5GC', tr('Data flow', 'Luồng dữ liệu')]
  const targets = lesson.steps.map((s, i) => ({
    name: lesson.id === 'phone-to-network' ? captions[i] : local(s.title),
    title: local(s.title),
  }))
  if (mode === 'learn')
    targets.push({ name: tr('Quick check', 'Câu hỏi'), title: tr('Quick check', 'Câu hỏi') })
  return `<section class="timeline">
    <h2 class="overline">${tr('In this lesson', 'Trong bài này')}</h2>
    <div class="timeline-row">${targets
      .map(
        (target, i) => `
      <a class="${i === step ? 'current' : i < step ? 'past' : ''}" href="${href(lesson, i)}" ${step === i ? 'aria-current="step"' : ''} title="${attr(target.title)}">
      <span class="number">${i === 5 ? icon('flag', 15) : i < step ? icon('check', 15) : i + 1}</span>
      <span class="caption">${target.name}</span></a>`
      )
      .join('')}
    </div>
  </section>`
}
function renderScene() {
  const number = lesson.chapter.id
  const selected = mode === 'practice' ? 4 : Math.min(step, 4)
  const quiz = mode === 'practice' || step === lesson.steps.length
  const settings = quiz ? {} : params
  const art =
    lesson.id === 'phone-to-network'
      ? network(selected, lang, settings, !quiz)
      : (number <= 6 ? downlink : uplink)(number, lesson.index, selected, lang, settings)
  const wide = document.body.classList.contains('wide')
  const first = lesson.id === 'phone-to-network'
  $('#scene').className = paused ? 'paused' : ''
  $('#scene').innerHTML = `
    <div class="scene-top">
      <div class="controls">${
        quiz
          ? `<span class="overline">${tr('Worked example', 'Ví dụ mẫu')}</span>`
          : art.controls
              .map(
                ({ key, label, options, value }) => `
        <label class="select-wrap">${first ? icon('route', 17) : `<span>${label}</span>`}
          <select data-control="${key}" aria-label="${label}">
          ${options.map(([id, name]) => `<option value="${id}" ${String(id) === String(value) ? 'selected' : ''}>${name}</option>`).join('')}
        </select>${icon('down', 14)}</label>`
              )
              .join('')
      }
        ${!quiz && mode === 'learn' && Object.keys(params).length ? `<button class="reset-example" data-action="reset">${icon('replay', 14)}${tr('Reset example', 'Đặt lại ví dụ')}</button>` : ''}
      </div>
      ${wide ? `<div class="zoom-buttons">${iconButton('minus', 'minus', tr('Zoom out', 'Thu nhỏ'))}${iconButton('plus', 'plus', tr('Zoom in', 'Phóng to'))}</div>` : ''}
      ${iconButton('expand', wide ? 'shrink' : 'expand', wide ? tr('Close full screen', 'Đóng toàn màn hình') : tr('Full screen', 'Toàn màn hình'))}
    </div>
    <div class="viewport"><div class="illustration" style="--zoom:${zoom}">${art.svg}</div></div>
    <div class="scene-bar">
    ${
      first
        ? `<div class="legend"><span><i class="sample radio"></i>${tr('Radio link', 'Vô tuyến')}</span>
      <span><i class="sample"></i>${tr('Wired link', 'Có dây')}</span>
      <span><i class="packet"></i>${tr('Data packet', 'Gói dữ liệu')}</span></div>`
        : `<div class="metrics">${art.metrics.map(([label, value]) => `<div><span>${label}</span><strong class="mono">${value}</strong></div>`).join('')}</div>`
    }
    <div class="animation-controls">
      ${iconButton('replay', 'replay', tr('Replay animation', 'Phát lại hoạt ảnh'))}
      ${iconButton('pause', paused ? 'play' : 'pause', paused ? tr('Play animation', 'Phát hoạt ảnh') : tr('Pause animation', 'Tạm dừng hoạt ảnh'))}
    </div></div>`
  const svg = $('.illustration svg')
  svg.setAttribute('aria-label', local(lesson.steps[selected].title))
  if (paused) svg.pauseAnimations()
  if (wide) centerDiagram()
}
function bookReference([section, page]) {
  const label = `§ ${section} · ${tr('p.', 'tr.')} ${page}`
  // Only the local course server has the book alongside the site directory.
  const localBook = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) &&
    /\/site\/(index\.html)?$/.test(location.pathname)
  if (!localBook) return `<span>${label}</span>`
  return `<a href="../5g-nr-bullet-points.pdf#page=${page + 1}" target="_blank" rel="noopener">${label} ${icon('link', 13)}</a>`
}

function references(item) {
  return `<details class="references"><summary>${icon('book', 17)}${tr('Book & standards', 'Sách và tiêu chuẩn')}${icon('down', 16)}</summary>
    <div class="reading"><strong>5G New Radio in Bullets</strong>
    ${item.book.map(bookReference).join('')}
    <strong>3GPP · Release 15</strong>
    ${item.specs.map(([spec, clause]) => `<a href="${specURL(spec)}" target="_blank" rel="noopener">TS ${spec} § ${clause} ${icon('link', 13)}</a>`).join('')}</div>
  </details>`
}
function renderStep() {
  const s = lesson.steps[step]
  const first = lesson.id === 'phone-to-network' && step === 0 && mode === 'learn'
  const lab = labs[lesson.id]
  const exercise = mode === 'playground' && step === lab[0]
  $('#explanation').innerHTML = `
    <div class="step-content">
      <div class="step-head"><span class="overline">${exercise ? tr('Experiment', 'Thử nghiệm') : tr('Step ' + (step + 1) + ' of 5', 'Bước ' + (step + 1) + '/5')}</span>
        <div class="mini-progress">${lesson.steps.map((_, i) => `<i class="${i <= step ? 'filled' : ''}"></i>`).join('')}</div></div>
      <h2>${local(s.title)}</h2>
      <p>${exercise ? lab[lang + 1] : local(s.body)}</p>
      ${
        first
          ? `<div class="tip">
        <strong>${icon('bulb', 19)}${tr('Try it', 'Thử ngay')}</strong>
        ${tr('Select the phone, tower, or servers to explore what each part does.', 'Chọn điện thoại, trạm gốc hoặc máy chủ để tìm hiểu vai trò của từng phần.')}
      </div>`
          : ''
      }
      <div class="more">
        <details id="engineering" ${engineeringOpen || mode === 'playground' ? 'open' : ''}>
          <summary>${icon('code', 17)}${exercise ? tr('Worked example', 'Ví dụ mẫu') : tr('Engineering details', 'Chi tiết kỹ thuật')}${icon('down', 16)}</summary>
          ${exercise ? `<p>${local(s.body)}</p>` : ''}
          <p>${local(s.detail)}</p>
        </details>
        ${references(lesson)}
      </div>
    </div>
    <div class="step-navigation">
      ${
        mode === 'playground'
          ? `<button class="primary" data-action="reset">${icon('replay')}${tr('Reset parameters', 'Đặt lại tham số')}</button>`
          : `
      <button data-action="previous" ${step === 0 && lesson === lessons[0] ? 'disabled' : ''}>${icon('back', 17)}${tr('Back', 'Quay lại')}</button>
      <button class="primary" data-action="next">${step === 4 ? tr('Quick check', 'Câu hỏi') : tr('Next', 'Tiếp')}${icon('arrow', 17)}</button>`
      }
    </div>`
  $('#engineering').ontoggle = (event) => {
    if (mode === 'learn' && event.target.isConnected) engineeringOpen = event.target.open
  }
}
function renderQuiz() {
  const q = lesson.quiz
  const solved = answer === q.correct
  const lastLesson = lesson === lessons.at(-1)
  const done = completed.size === lessons.length
  $('#explanation').innerHTML = `
    <div class="step-content">
      <div class="overline">${tr('Quick check', 'Câu hỏi ôn tập')}</div>
      <h2 class="question">${local(q.q)}</h2>
      <div class="choices">${q.options
        .map(
          (item, i) => `
        <button data-answer="${i}" class="${answer === i ? (solved ? 'correct' : 'incorrect') : ''}" ${solved ? 'disabled' : ''}>
        <b class="mono">${String.fromCharCode(65 + i)}</b>${local(item)}</button>`
        )
        .join('')}
      </div>
      ${
        answer !== null
          ? `<div class="feedback ${solved ? 'success' : ''}"><strong>${solved ? tr('Correct', 'Chính xác') : tr('Try again', 'Hãy thử lại')}</strong>
        <p>${local(q.why)}</p></div>`
          : ''
      }
      ${solved && done ? `<p>${tr('All 24 lessons complete!', 'Đã hoàn thành 24 bài học!')}</p>` : ''}
      ${references(lesson)}
    </div>
    <div class="step-navigation">
      <button data-action="review">${icon('back', 16)}${tr('Review', 'Ôn lại')}</button>
      <button class="primary" data-action="next-lesson" ${!solved ? 'disabled' : ''}>
        ${lastLesson ? (done ? tr('Restart', 'Về đầu') : tr('Continue', 'Tiếp tục')) : tr('Next lesson', 'Bài tiếp')}${icon('arrow', 16)}</button>
    </div>`
}

function glossary(query = '') {
  const key = normalized(query)
  return terms
    .filter((entry) => normalized(entry.join(' ')).includes(key))
    .map(([term, en, vi, id]) => {
      const item = lessons.find((l) => l.id === id)
      return `<a class="term" href="${href(item, 0, 'learn')}"><strong class="mono">${term}</strong>
      <span>${tr(en, vi)}</span>${icon('right', 16)}</a>`
    })
    .join('')
}
const noResults = () =>
  `<p class="nothing">${tr('No results. Try another term.', 'Không có kết quả. Thử từ khác.')}</p>`
function renderReference() {
  $('#main').innerHTML = `<section class="reference-page">
    <h1>${tr('Reference', 'Tra cứu')}</h1>
    <div class="search-field">${icon('search')}<input id="filter" type="search" placeholder="${tr('Find a term, e.g. SSB', 'Tìm thuật ngữ, ví dụ SSB')}"></div>
    <div id="glossary">${glossary()}</div></section>`
  $('#filter').oninput = (e) => {
    $('#glossary').innerHTML = glossary(e.target.value) || noResults()
  }
}
function showSearch() {
  const dialog = $('#search')
  dialog.innerHTML = `<div class="search-field">${icon('search', 21)}
    <input id="query" placeholder="${tr('Search lessons and terms…', 'Tìm bài học và thuật ngữ…')}" autocomplete="off">
    ${iconButton('close-search', 'close', tr('Close', 'Đóng'))}</div><div class="results"></div>`
  const query = $('#query')
  function filter() {
    const key = normalized(query.value)
    const lessonLinks = lessons
      .map((item) => {
        const fields = [...item.title, ...item.chapter.title, ...item.summary]
        const i = fields.some((value) => normalized(value).includes(key))
          ? 0
          : item.steps.findIndex((s) =>
              [...s.title, ...s.body, ...s.detail].some((value) => normalized(value).includes(key))
            )
        if (i < 0) return ''
        return `<a href="${href(item, i, 'learn')}">${folder(colors[item.chapter.id - 1], false)}
        <span>${local(item.title)}<small>${local(item.chapter.title)} · ${local(item.steps[i].title)}</small></span>
        ${icon('right', 16)}</a>`
      })
      .join('')
    $('.results').innerHTML = (key ? glossary(query.value) : '') + lessonLinks || noResults()
    $('.results').scrollTop = 0
  }
  filter()
  query.oninput = filter
  query.onkeydown = (e) => {
    if (e.key === 'Enter') $('.results a')?.click()
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      $('.results a')?.focus()
    }
  }
  dialog.showModal()
  query.focus()
}
function toggleMenu() {
  document.body.classList.toggle(small.matches ? 'menu-open' : 'collapsed')
}
function resetZoom() {
  zoom = 1
  renderScene()
}
function centerDiagram() {
  const area = $('.viewport')
  area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2
  area.scrollTop = (area.scrollHeight - area.clientHeight) / 2
}
function resizeScene(direction) {
  zoom = Math.max(1, Math.min(4, zoom + direction * 0.5))
  $('.illustration').style.setProperty('--zoom', zoom)
  centerDiagram()
}
function changePause() {
  paused = !paused
  $('#scene').classList.toggle('paused', paused)
  const svg = $('.illustration svg')
  if (paused) svg.pauseAnimations()
  else svg.unpauseAnimations()
  const button = $('[data-action=pause]')
  button.innerHTML = icon(paused ? 'play' : 'pause')
  button.title = paused ? tr('Play animation', 'Phát hoạt ảnh') : tr('Pause animation', 'Tạm dừng hoạt ảnh')
  button.setAttribute('aria-label', button.title)
}
const actions = {
  menu: toggleMenu,
  'show-chapter': () => {
    expanded.add(lesson.chapter.id)
    document.body.classList.remove('collapsed')
    if (small.matches) document.body.classList.add('menu-open')
    renderOutline()
    $('.lesson.active')?.scrollIntoView({ block: 'nearest' })
  },
  search: showSearch,
  'close-search': () => $('#search').close(),
  theme: () => {
    dark = !dark
    save()
    render()
  },
  language: () => {
    lang = 1 - lang
    save()
    render()
  },
  previous: () => {
    if (step > 0) go(lesson, step - 1)
    else if (lesson !== lessons[0]) go(lessons[lessons.indexOf(lesson) - 1], 4)
  },
  next: () => go(lesson, step + 1),
  'next-lesson': () =>
    go(lessons[lessons.indexOf(lesson) + 1] || lessons.find((l) => !completed.has(l.id)) || lessons[0]),
  review: () => go(lesson, mode === 'practice' ? 0 : 4, 'learn'),
  pause: changePause,
  replay: () => {
    paused = false
    renderScene()
  },
  expand: () => {
    document.body.classList.toggle('wide')
    resetZoom()
    $('[data-action=expand]').focus({ preventScroll: true })
  },
  plus: () => resizeScene(1),
  minus: () => resizeScene(-1),
  reset: () => {
    params = {}
    renderScene()
  },
}
document.addEventListener('click', (event) => {
  const el = event.target.closest('a,button,[data-action],[data-step]')
  if (!el) {
    if (event.target === $('#search')) $('#search').close()
    return
  }
  const { action, chapter, step: target, answer: choice } = el.dataset
  if (action) actions[action]()
  if (chapter) {
    const id = Number(chapter)
    if (expanded.has(id)) expanded.delete(id)
    else expanded.add(id)
    renderOutline()
    $(`[data-chapter="${id}"]`).focus({ preventScroll: true })
  }
  if (target !== undefined) go(lesson, Number(target))
  if (choice !== undefined) {
    answer = Number(choice)
    if (answer === lesson.quiz.correct) {
      completed.add(lesson.id)
      save()
      renderOutline()
    }
    renderQuiz()
    const focus = answer === lesson.quiz.correct ? '[data-action=next-lesson]' : `[data-answer="${answer}"]`
    $(focus).focus({ preventScroll: true })
  }
  if (el.matches('a[href^="#"]')) {
    $('#search').close()
    document.body.classList.remove('menu-open')
    if (el.hash === location.hash) {
      event.preventDefault()
      route()
    }
  }
})
document.addEventListener('change', (event) => {
  const key = event.target.dataset.control
  if (!key) return
  params[key] = event.target.value
  renderScene()
  $(`[data-control="${key}"]`)?.focus({ preventScroll: true })
})
document.addEventListener('keydown', (event) => {
  if (event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) {
    event.preventDefault()
    if (!$('#search').open) showSearch()
    return
  }
  if ($('#search').open) return
  if (event.key === 'Escape') {
    if (document.body.classList.contains('wide')) actions.expand()
    document.body.classList.remove('menu-open')
    return
  }
  if (event.target.closest('input,select,textarea') || event.ctrlKey || event.metaKey || event.altKey) return
  if (event.target.closest('[data-step]') && ['Enter', ' '].includes(event.key)) {
    event.preventDefault()
    go(lesson, Number(event.target.closest('[data-step]').dataset.step))
    return
  }
  if (mode === 'reference' || document.body.classList.contains('menu-open')) return
  if (event.key === ' ' && !event.target.closest('button,summary,a')) {
    event.preventDefault()
    actions.pause()
  }
  if (event.key.toLowerCase() === 'r') actions.replay()
  if (mode === 'practice' || document.body.classList.contains('wide')) return
  if (event.key === 'ArrowLeft') actions.previous()
  if (event.key === 'ArrowRight' && step < (mode === 'learn' ? 5 : 4)) actions.next()
})
window.addEventListener('hashchange', route)
small.addEventListener('change', () => document.body.classList.remove('menu-open'))
reduced.addEventListener('change', () => {
  if (reduced.matches && !paused && mode !== 'reference') changePause()
})
route()
