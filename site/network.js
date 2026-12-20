// All three sites share a ground plane. The labels stay upright as the scene scales.
const ink = '#322e2b'
const path = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`
const group = (x, y, inner, attrs = '') => `<g transform="translate(${x} ${y})" ${attrs}>${inner}</g>`
const label = (x, y, text, size = 17, attrs = '') =>
  `<text x="${x}" y="${y}" text-anchor="middle" stroke="none" fill="var(--ink)" font-size="${size}" ${attrs}>${text}</text>`

function box(x, y, w, d, h, colors = ['#fffdf3', '#e6dfd0', '#c9beae']) {
  const a = w * 0.48,
    b = d * 0.48
  return group(
    x,
    y,
    [
      path(`M0 0l${-w} ${-a}v${-h}l${w} ${a}Z`, colors[1]),
      path(`M0 0l${d} ${-b}v${-h}l${-d} ${b}Z`, colors[2]),
      path(`M0 ${-h}l${-w} ${-a} ${d} ${-b} ${w} ${a}Z`, colors[0]),
    ].join('')
  )
}
function base(accent, shade) {
  return `
    <path d="M-100 22Q-113 15-100 9L-7-36Q0-40 8-36L104 10Q117 17 104 23L9 70Q2 73-6 70Z" fill="var(--shadow)" stroke="none"/>
    ${path('M-106 0v12q0 4 6 7l92 45q8 4 16 0l92-45q6-3 6-7V0L0 34Z', shade)}
    ${path('M-105 1v11q0 4 5 6l92 45q4 2 8 2V39Z', accent, 'stroke="none"')}
    ${path('M-100 6Q-112 0-100-6L-8-51Q0-55 8-51L100-6Q112 0 100 6L8 51Q0 55-8 51Z', '#fffdf5')}
    ${path('M-93 0 0-45 93 0 0 45Z', accent, 'stroke="none" opacity=".38"')}
    ${path('M0 54v10m75-40v6m6-9v6m6-9v6', 'none', 'stroke-width="1.5"')}`
}
function tree(x, y, scale = 1) {
  return group(
    x,
    y,
    `
    <g transform="scale(${scale})">
    <ellipse cx="6" cy="0" rx="12" ry="4" opacity=".18" stroke="none" fill="#41624d"/>
    ${path('M0 0v-17', 'none', 'stroke-width="4"')}
    ${path('M0-44C-6-44-13-22-13-15A13 12 0 0 0 13-15C13-22 6-44 0-44Z', '#a4cea2')}
    ${path('M2-42C4-16 1-12-9-8Q3 0 10-9Q16-16 2-42', '#7cb28a', 'stroke="none"')}
    ${path('M0-6v-14m-5 3 5 5 5-6', 'none', 'stroke-width="1.5"')}</g>`
  )
}
export function phone() {
  return (
    base('#b5d8f7', '#85b8e6') +
    `
    <ellipse transform="rotate(12)" cx="8" cy="6" rx="53" ry="14" fill="#536f8c" opacity=".2" stroke="none"/>
    ${tree(-69, 2, 0.75)}${tree(65, 0, 0.58)}
    <g transform="translate(-42 -125) skewY(-23)">
      <rect x="-8" y="-4" width="81" height="147" rx="12" fill="#8299af"/>
      ${path('M-8 10Q-8-4 4-4H62Q66-4 71 1L8 10Z', '#c3d5df', 'stroke="none"')}
      <rect width="81" height="147" rx="12" fill="#414953" stroke-width="2.6"/>
      <rect x="5" y="5" width="71" height="137" rx="9" fill="#c1e4ff" stroke-width="1.5"/>
      ${path('M6 78L75 36V86L6 134Z', '#fff', 'stroke="none" opacity=".32"')}
      ${path('M6 102Q18 89 39 101T75 87V133Q75 141 67 141H14Q6 141 6 133Z', '#88b9f0', 'stroke="none"')}
      ${path('M6 119Q22 110 40 117T75 108V133Q75 141 67 141H14Q6 141 6 133Z', '#739dd9', 'stroke="none"')}
      <rect x="30" y="9" width="20" height="5" rx="2.5" fill="#333841" stroke="none"/>
      <rect x="60" y="11" width="9" height="4" rx="1" fill="#eff9f6" stroke-width="1.2"/>
      ${path('M12 15v-2m3 2v-4m3 4V9M31 135h19M-4 31v14m0 6v11', 'none', 'stroke-width="2.2"')}
      <text x="40" y="80" text-anchor="middle" font-size="36" font-weight="800" letter-spacing="-2" stroke="none" fill="#25384f">5G</text>
    </g>
    ${path('M-58 23l5-2m3 6 4-2m92-45 4-2m6 5 3-2', 'none', 'stroke="#67889c"')}
  `
  )
}
export function tower() {
  const beams = [0, 1, 2, 3]
    .map((i) => {
      const w = 26 - i * 4,
        h = w - 4,
        y = 10 - i * 31
      return `<path d="M${-w} ${y}L${h} ${y - 31}H${-h}L${w} ${y}" stroke-width="4.6"/>
            <path d="M${-w} ${y}L${h} ${y - 31}H${-h}L${w} ${y}" stroke="${i % 2 ? '#fff9e7' : '#fc8854'}" stroke-width="1.8"/>`
    })
    .join('')
  const leg = (x) => `
    <path d="M${x * 26} 12L${x * 8}-130" stroke-width="8"/>
    <path d="M${x * 26} 12L${x * 8}-130" stroke="#fff2da" stroke-width="4.8"/>
    <path d="M${x * 26} 12L${x * 8}-130" stroke="#f87848" stroke-width="4.8" stroke-dasharray="30 30"/>`
  return (
    base('#ffcc9f', '#f5a66b') +
    `
    ${tree(-63, 0, 0.88)}${tree(-48, 11, 0.54)}
    ${path('M-24 14 21 28 83-2 7-12Z', '#c39777', 'stroke="none" opacity=".35"')}
    ${box(18, -7, 27, 15, 17)}
    <g fill="none">
      ${path('M-4-149V-11L9-3V-149M1-149V-6', 'none', 'stroke-width="2.6"')}
      ${beams}${leg(-1)}${leg(1)}
      ${path('M0-169v47m-34 8h68m-68 23h68', 'none', 'stroke-width="4.5"')}
      ${path('M-34-114h68m-68 23h68', 'none', 'stroke="#f8efda" stroke-width="1.5"')}
    </g>
    ${box(-24, 23, 12, 11, 10)}${box(29, 23, 12, 11, 10)}
    ${box(57, 7, 21, 15, 26)}
    ${path('M40-18l12 6m-12-2 12 6m-12-2 12 6', 'none', 'stroke-width="1.2"')}
    ${box(9, -103, 16, 8, 44, ['#ffd7b4', '#ff955e', '#de5e38'])}
    ${box(-26, -80, 12, 7, 53, ['#fffdf1', '#fff7e6', '#d7cdbf'])}
    ${box(36, -80, 12, 7, 53, ['#fffdf1', '#fff7e6', '#d7cdbf'])}
    ${path('M-34-128v38m62-38v38M-3-142v32', 'none', 'stroke="#fff" stroke-width="2.2"')}
    <circle cx="0" cy="-169" r="5.3" fill="#ff7546"/>
    ${[-1, 1]
      .map(
        (sign) => `<g transform="scale(${sign} 1)" stroke="#ed713f" stroke-width="4.8" fill="none">
      <path class="wave" d="M49-142q16 18 0 38"/>
      <path class="wave" style="animation-delay:.28s" d="M60-152q25 28 0 57"/>
      <path class="wave" style="animation-delay:.55s" d="M71-161q34 36 0 75"/></g>`
      )
      .join('')}
  `
  )
}
export function core() {
  const cabinet = (x, y, h) =>
    group(
      x,
      y,
      `
    ${box(0, 0, 38, 31, h, ['#ede8ff', '#bca9e4', '#9388bb'])}
    <g transform="skewY(25.65)">
      ${Array.from(
        { length: Math.floor((h - 10) / 15) },
        (_, i) => `
        <g transform="translate(-33 ${6 - h + 15 * i})" stroke-width="1.3">
          <rect width="28" height="11" rx="2" fill="#514e68"/>
          <path d="M4 5.5h11" stroke="#c9c5dc" stroke-width="2"/>
          <circle class="led" style="animation-delay:${i * 0.38}s" cx="23" cy="5.5" r="2" fill="${i % 3 ? '#99eac0' : '#ffc06e'}" stroke="none"/>
        </g>`
      ).join('')}
    </g>
    ${[6, 10, 14, 18, 22].map((dx) => path(`M${dx} ${-11 - dx * 0.48}v-12`, 'none', 'stroke-width="1.4"')).join('')}
  `
    )
  return (
    base('#dbd1f5', '#ada0cd') +
    `
    ${path('M-67 0 -11 30 78-3 24-23Z', '#514a64', 'opacity=".18" stroke="none"')}
    ${path('M-41-103a19 19 0 1 1 4-38c7-34 52-34 59-5 16-10 37 0 35 15 24 0 26 29 2 29Z', '#fffdfb')}
    ${path('M-50-109h105q16-1 14-13', 'none', 'stroke="#d8d5e4" stroke-width="4"')}
    ${cabinet(11, -5, 100)}${cabinet(-29, 14, 83)}${cabinet(49, 15, 81)}
    ${box(10, 35, 30, 19, 10, ['#fffdf1', '#ebdcc6', '#d7cdbf'])}
    ${path('M-14 18l8 4m-3-7 8 4m-2-7 8 4', 'none', 'stroke-width="1.5"')}`
  )
}

function connector(x, y, endX, endY, radio, reverse) {
  const line = `M${x} ${y}L${endX} ${endY}`
  const motion = reverse ? `M${endX} ${endY}L${x} ${y}` : line
  return `
    ${path(line, 'none', `stroke="var(--ink)" stroke-width="2.3" ${radio ? 'stroke-dasharray="7 8"' : ''}`)}
    <g class="traveler" style="offset-path:path('${motion}');offset-rotate:0deg;animation-delay:${radio ? '-.5s' : '-1.6s'}">
      ${box(0, 8, 10, 10, 10, ['#ffca96', '#ff8c52', '#e96a34'])}
    </g>`
}

function site(x, y, art, name, description, index, step, interactive) {
  const active = step === index
  return group(
    x,
    y,
    `
    ${active ? '<ellipse class="wave" cx="0" cy="6" rx="120" ry="73" fill="var(--orange-soft)" stroke="var(--orange)" stroke-dasharray="5 5"/>' : ''}
    ${art}
    <g class="node-caption">
      <rect x="-36" y="81" width="72" height="32" rx="9" stroke="var(--ink)" stroke-width="1.6" fill="${active ? 'var(--orange-soft)' : 'var(--paper)'}"/>
      ${label(0, 103, name, 19, 'class="mono" font-weight="800"')}
      ${label(0, 136, description, 17, 'font-weight="600"')}
    </g>`,
    interactive
      ? `class="site-node" role="button" tabindex="0" aria-label="${name} · ${description}" data-step="${index}"`
      : ''
  )
}

export function network(step, lang, params, interactive) {
  const vi = lang === 1,
    uplink = params.direction ? params.direction === 'ul' : step !== 4
  return {
    metrics: [],
    controls: [
      {
        key: 'direction',
        label: vi ? 'Hướng truyền' : 'Direction',
        value: uplink ? 'ul' : 'dl',
        options: [
          ['ul', vi ? 'Đường lên' : 'Uplink'],
          ['dl', vi ? 'Đường xuống' : 'Downlink'],
        ],
      },
    ],
    svg: `<svg viewBox="0 0 760 450" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    ${connector(189, 254, 309, 206, true, !uplink)}
    ${connector(450, 206, 571, 254, false, !uplink)}
    ${label(230, 203, 'Uu', 16, 'class="mono" font-weight="600"')}
    ${label(530, 203, 'NG', 16, 'class="mono" font-weight="600"')}
    ${site(122, 288, phone(), 'UE', vi ? 'Thiết bị người dùng' : 'User equipment', 1, step, interactive)}
    ${site(380, 196, tower(), 'gNB', vi ? 'Trạm gốc 5G' : 'Base station', 2, step, interactive)}
    ${site(638, 288, core(), '5GC', vi ? 'Mạng lõi 5G' : '5G Core', 3, step, interactive)}
    </svg>`,
  }
}
