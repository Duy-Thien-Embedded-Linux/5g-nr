import { phone, tower } from './network.js'

const paint = (name) => (name === 'none' ? 'none' : `var(--${name})`)
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('')

function text(x, y, value, size = 18, color = 'ink', mono = false, align = 'middle') {
  const safe = String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  return `<text x="${x}" y="${y}" fill="${paint(color)}" font-size="${size}" font-weight="600"
    ${mono ? 'class="mono"' : ''} text-anchor="${align}">${safe}</text>`
}

function box(x, y, width, height, fill = 'paper', stroke = 'edge', radius = 7, line = 1.5) {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}"
    fill="${paint(fill)}" stroke="${paint(stroke)}" stroke-width="${line}"/>`
}

function path(d, color = 'ink', width = 1.8, fill = 'none', dash = '') {
  return `<path d="${d}" stroke="${paint(color)}" stroke-width="${width}" fill="${paint(fill)}"
    ${dash ? `stroke-dasharray="${dash}"` : ''}/>`
}

function dot(x, y, color, radius = 5) {
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${paint(color)}"/>`
}

function tag(x, y, width, label, color, active = true) {
  const fill = active ? `${color}-soft` : 'paper'
  return (
    box(x - width / 2, y - 19, width, 38, fill, active ? color : 'edge', 8) +
    text(x, y + 6, label, 17, active ? 'ink' : 'muted')
  )
}

function radioNode(x, y, draw, scale = 0.5) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" stroke="#322e2b" fill="none"
    stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${draw()}</g>`
}

function packet(route, color) {
  return `<g class="traveler" style="offset-path:path('${route}');offset-rotate:0deg">
    ${box(-6, -6, 12, 12, color, 'paper', 3, 1.8)}
    ${path('M-3 0H3', 'paper', 1.6)}</g>`
}

function arrow(x1, x2, y, color, active) {
  const direction = x2 > x1 ? 1 : -1
  const end = x2 - 10 * direction
  const route = `M${x1} ${y}H${end}`
  return (
    path(route, color, active ? 2.6 : 1.6) +
    path(`M${end} ${y - 5}L${x2} ${y}L${end} ${y + 5}Z`, color, 1, color) +
    (active ? packet(route, color) : '')
  )
}

// The two lifelines stay fixed. Each row is a single exchange, or a local timer event.
function sequence(rows, active, compact = false) {
  const start = compact ? 93 : 156
  const gap = 59
  const bottom = start + 4 * gap + 10
  const art = compact
    ? tag(102, 33, 95, 'UE', 'blue') + tag(658, 33, 95, 'gNB', 'orange')
    : radioNode(102, 86, phone, 0.44) +
      radioNode(658, 86, tower, 0.44) +
      text(181, 84, 'UE', 20, 'ink', true) +
      text(575, 84, 'gNB', 20, 'ink', true)
  const top = compact ? 52 : 118
  return (
    art +
    path(`M102 ${top}V${bottom}M658 ${top}V${bottom}`, 'muted', 1.4, 'none', '4 6') +
    rows
      .map(([direction, name, description], index) => {
        const current = index === active
        const y = start + gap * index
        const tone = { ul: 'blue', dl: 'orange', wait: 'violet', both: 'green' }[direction]
        const color = index <= active ? tone : 'muted'
        let link = ''
        if (direction === 'wait') {
          link =
            path(`M102 ${y}H658`, color, 1.8, 'none', '6 6') +
            `<circle cx="102" cy="${y}" r="11" fill="${paint('paper')}" stroke="${paint(color)}" stroke-width="2"/>` +
            path(`M102 ${y - 6}v6l5 3`, color)
        } else if (direction === 'both') {
          link = arrow(102, 658, y - 3, color, current) + arrow(658, 102, y + 3, color, current)
        } else {
          const ul = direction === 'ul'
          link = arrow(ul ? 102 : 658, ul ? 658 : 102, y, color, current) + dot(ul ? 102 : 658, y, color, 4)
        }
        return (
          (current ? box(66, y - 29, 628, gap - 2, `${tone}-soft`, tone, 9, 1.4) : '') +
          link +
          text(380, y - 10, name, 18, index > active ? 'muted' : 'ink') +
          text(380, y + 20, description, 16, current ? 'ink' : 'muted')
        )
      })
      .join('')
  )
}

function prach({ step, t, select }) {
  const beam = Number(
    select('ssb', 'SSB', [
      ['1', '1'],
      ['0', '0'],
    ])
  )
  const preamble = Number(
    select('preamble', 'Preamble', [
      ['7', '7'],
      ['13', '13'],
    ])
  )
  const occasion = beam ? 'B' : 'A'
  const sig = step < 2 ? 'orange' : 'blue'
  const route = step < 2 ? 'M572 94H188' : 'M188 94H572'
  const label = [
    'SIB1 · RACH-ConfigCommon',
    'SSB ' + beam,
    t('Occasion ', 'Cơ hội ') + occasion,
    'Preamble ' + preamble,
    'PRACH · A1',
  ][step]
  let art =
    radioNode(110, 135, phone, 0.67) +
    radioNode(650, 135, tower, 0.67) +
    text(110, 206, 'UE', 18, 'ink', true) +
    text(650, 206, 'gNB', 18, 'ink', true) +
    path(route, sig, 2, 'none', '6 6') +
    packet(route, sig) +
    text(380, 74, label, 21) +
    text(380, 124, step < 2 ? 'gNB → UE' : 'UE → gNB', 16, 'muted', true)

  if (step < 3) {
    art += text(380, 197, t('SSB to PRACH association', 'Liên kết SSB với PRACH'), 20)
    for (const i of [0, 1]) {
      const selected = i === beam
      const y = 237 + 72 * i
      art +=
        tag(178, y, 146, 'SSB ' + i, 'orange', selected) +
        arrow(251, 318, y, selected ? 'orange' : 'muted', selected) +
        tag(445, y, 254, t('UL occasion ', 'Cơ hội UL ') + (i ? 'B' : 'A'), 'blue', selected) +
        text(630, y + 6, '12 PRB', 17, selected ? 'blue' : 'muted', true)
    }
    const note =
      step === 2
        ? t('Index 79 · Subframe 9 · A1 · 30 kHz', 'Chỉ số 79 · Khung con 9 · A1 · 30 kHz')
        : t('One SSB per occasion in this configuration', 'Ví dụ này gán một SSB cho mỗi cơ hội')
    art += text(380, 391, note, 17, 'muted')
  } else if (step === 3) {
    art += text(380, 192, t('Example preamble pool', 'Nhóm preamble ví dụ') + ' · ' + occasion, 20)
    art += repeat(16, (i) => {
      const x = 156 + (i % 8) * 64
      const y = 250 + 65 * Math.floor(i / 8)
      return tag(x, y, 54, String(i), 'blue', i === preamble)
    })
    art += text(380, 391, t('Selected index', 'Chỉ số đã chọn') + '  →  ' + preamble, 20, 'blue', true)
  } else {
    art +=
      tag(248, 184, 65, 'CP', 'violet') +
      tag(347, 184, 123, '139', 'blue') +
      tag(478, 184, 123, '139', 'blue') +
      text(
        380,
        253,
        t('Correlation by preamble index · illustration', 'Tương quan theo chỉ số preamble · minh hoạ'),
        17
      ) +
      path('M91 272V370H669', 'muted') +
      repeat(16, (i) => {
        const height = i === preamble ? 88 : 5 + ((i * 7) % 11)
        const x = 110 + i * 36
        return (
          box(x - 9, 370 - height, 18, height, i === preamble ? 'green' : 'edge', 'none', 3) +
          text(x, 396, i, 16, i === preamble ? 'green' : 'muted', true)
        )
      })
  }
  return {
    art,
    metrics: [
      ['SSB', String(beam)],
      [t('Occasion', 'Cơ hội'), occasion],
      ['Preamble', String(preamble)],
    ],
  }
}

function randomAccess({ step, t, select }) {
  const result = select('outcome', t('Response', 'Phản hồi'), [
    ['guided', t('Follow steps', 'Theo từng bước')],
    ['ok', 'RAR'],
    ['miss', t('Timeout', 'Hết hạn')],
  ])
  const timeout = result === 'miss' || (result === 'guided' && step === 4)
  const first = ['ul', 'Msg1 · PRACH', 'Preamble 7']
  const rows = timeout
    ? [
        first,
        ['wait', t('Monitor PDCCH', 'Theo dõi PDCCH'), 'RA-RNTI'],
        [
          'wait',
          t('Response window expires', 'Cửa sổ phản hồi hết hạn'),
          t('No matching RAPID', 'Không có RAPID phù hợp'),
        ],
        ['wait', 'Backoff', t('Reselect a PRACH resource', 'Chọn lại tài nguyên PRACH')],
        ['ul', t('Retry Msg1', 'Gửi lại Msg1'), 'PRACH'],
      ]
    : [
        first,
        ['dl', 'Msg2 · RAR', 'PDSCH · RAPID 7 + TA + UL grant'],
        ['ul', 'Msg3 · RRCSetupRequest', 'PUSCH · CCCH'],
        [
          'dl',
          t('Msg4 · Contention resolution', 'Msg4 · Phân giải tranh chấp'),
          'PDSCH · UE Contention Resolution Identity',
        ],
        ['ul', 'HARQ-ACK', t('Acknowledge Msg4', 'Xác nhận Msg4')],
      ]
  return {
    art: sequence(rows, step),
    metrics: [
      ['PRACH', '7'],
      ['RAR', timeout ? '—' : 'RAPID 7'],
      [t('Result', 'Kết quả'), timeout ? t('Retry', 'Thử lại') : t('Success', 'Thành công')],
    ],
  }
}

function uci({ step, t, select }) {
  const feedback = select('decode', 'UCI', [
    ['auto', t('Follow steps', 'Theo từng bước')],
    ['ack', 'ACK'],
    ['nack', 'NACK'],
    ['sr', 'SR'],
    ['csi', 'CSI'],
  ])
  const source = feedback === 'auto' ? [0, 1, 2, 0, 0][step] : { ack: 0, nack: 0, sr: 1, csi: 2 }[feedback]
  const ack = feedback === 'nack' ? 'NACK' : 'ACK'
  const channel =
    source === 0
      ? select('overlap', t('PUSCH overlap', 'Trùng PUSCH'), [
          ['auto', t('Follow steps', 'Theo từng bước')],
          ['yes', t('Yes', 'Có')],
          ['no', t('No', 'Không')],
        ])
      : 'no'
  const overlap = channel === 'yes' || (channel === 'auto' && step === 4)
  const requests = [
    [ack, t('Decode result', 'Kết quả giải mã'), 'blue'],
    ['SR', t('Need a grant', 'Xin cấp phát'), 'orange'],
    ['CSI', t('Channel report', 'Báo cáo kênh'), 'violet'],
  ]
  let art = repeat(3, (i) => {
    const [name, meaning, color] = requests[i]
    const current = i === source
    const x = 150 + 230 * i
    const route = `M${x} 112V131Q${x} 142 ${x + (380 - x) / 2} 152L380 176`
    return (
      tag(x, 57, 156, name, color, current) +
      text(x, 100, meaning, 17, current ? 'ink' : 'muted') +
      path(route, current ? color : 'edge', current ? 2.5 : 1.4) +
      (current ? packet(route, color) : '')
    )
  })
  art += tag(380, 195, 165, 'UCI', 'green')
  const transport = overlap ? 'PUSCH' : 'PUCCH'
  const mapping = ['PUCCH · Format 0', 'PUCCH · SR', 'PUCCH · CSI'][source]
  const message = [ack + ' · 1 bit', t('Positive SR', 'SR dương'), 'CRI · RI · PMI · CQI'][source]
  art +=
    radioNode(112, 340, phone, 0.64) +
    radioNode(648, 340, tower, 0.64) +
    text(112, 412, 'UE', 18, 'ink', true) +
    text(648, 412, 'gNB', 18, 'ink', true) +
    path('M380 214V255', 'green', 2.3) +
    tag(380, 275, 240, message, requests[source][2]) +
    arrow(194, 566, 324, 'blue', true) +
    text(380, 364, overlap ? 'PUSCH · UCI + UL-SCH' : mapping, 19)
  if (step === 3 && !overlap)
    art += text(380, 397, 'PRI 0 · 1 PRB × 2 ' + t('symbols', 'ký hiệu'), 16, 'muted')
  return {
    art,
    metrics: [
      ['UCI', requests[source][0]],
      [t('Channel', 'Kênh'), transport],
    ],
  }
}

// Each example occupies the end of the slot. DM-RS indices are relative to that allocation.
function pucch({ step, t, select }) {
  const mode = select('format', t('Format', 'Định dạng'), [
    ['auto', t('Follow steps', 'Theo từng bước')],
    ...repeatOptions(0, 5),
  ])
  const format = mode === 'auto' ? step : Number(mode)
  const [bits, span, prbs] = [
    [1, 2, 1],
    [2, 14, 1],
    [8, 2, 2],
    [20, 10, 2],
    [12, 10, 1],
  ][format]
  const rows = 12 * prbs
  const height = 240 / rows
  const start = 14 - span
  let pilots = 0
  let art =
    text(380, 39, 'PUCCH · ' + t('Format ', 'Định dạng ') + format, 22) +
    text(
      380,
      70,
      [
        t('Cyclic shift', 'Dịch vòng'),
        'QPSK · OCC',
        t('Small block code', 'Mã khối ngắn'),
        'Polar · DFT',
        'Polar · OCC 2 · DFT',
      ][format],
      17,
      'muted'
    ) +
    text(51, 103, rows - 1, 16, 'muted', true) +
    text(51, 330, 0, 16, 'muted', true) +
    `<g transform="translate(38 215) rotate(-90)">${text(0, 0, t('Subcarrier', 'Sóng mang con'), 16, 'muted')}</g>`
  for (let symbol = 0; symbol < 14; symbol++) {
    const x = 78 + symbol * 44
    const l = symbol - start
    art += repeat(rows, (k) => {
      const y = 94 + (rows - 1 - k) * height
      const dmrs =
        l >= 0 &&
        ((format === 1 && l % 2 === 0) ||
          (format === 2 && k % 3 === 1) ||
          (format >= 3 && (l === 2 || l === 7)))
      if (dmrs) pilots++
      const color = dmrs ? 'orange' : 'blue'
      return box(
        x + 1,
        y + 1,
        42,
        height - 2,
        l < 0 ? 'paper' : color + '-soft',
        l < 0 ? 'edge' : color,
        1,
        0.8
      )
    })
    art += text(x + 22, 359, symbol, 16, l < 0 ? 'muted' : 'ink', true)
  }
  art +=
    packet(`M${78 + start * 44} 87H694`, 'blue') +
    text(380, 384, t('OFDM symbol', 'Ký hiệu OFDM'), 16, 'muted') +
    tag(251, 418, 220, 'UCI · ' + (span * rows - pilots) + ' RE', 'blue') +
    tag(509, 418, 220, 'DM-RS · ' + pilots + ' RE', 'orange', pilots > 0)
  return {
    art,
    metrics: [
      ['UCI', bits + ' bit'],
      [t('Symbols', 'Ký hiệu'), String(span)],
      ['PRB', String(prbs)],
    ],
  }
}

// The two MCS presets use table 1, one layer and the same 1,320 data RE.
function ulSch({ step, t, select }) {
  const mcs = Number(
    select('mcs', 'MCS', [
      ['0', '0'],
      ['1', '1'],
    ])
  )
  const [rate, payload, lifting] = mcs === 0 ? [120, 304, 40] : [157, 408, 56]
  const withCrc = payload + 16
  const padded = 10 * lifting
  const encoded = 50 * lifting
  const capacity = 2 * 1320
  const rows = [
    ['UL-SCH', t('Transport block', 'Khối truyền tải'), payload],
    ['CRC16', t('Transport block + CRC', 'Khối truyền tải + CRC'), withCrc],
    ['LDPC · BG2', 'Zc = ' + lifting + '  ·  ' + (padded - withCrc) + t(' filler bits', ' bit đệm'), encoded],
    [
      t('Rate matching', 'Phối hợp tốc độ'),
      t('Capacity without UCI', 'Dung lượng khi không có UCI'),
      capacity,
    ],
    [t('Multiplexing', 'Ghép kênh'), t('UL-SCH + encoded CSI', 'UL-SCH + CSI đã mã hoá'), capacity],
  ]
  const output = [
    ['10 PRB × (12 × 12 − 12) = 1320 RE', 'QPSK · R = ' + rate + '/1024'],
    [payload + ' + 16 = ' + withCrc + ' bit', t('One code block', 'Một khối mã')],
    ['K = 10 × ' + lifting + ' = ' + padded, 'N = 50 × ' + lifting + ' = ' + encoded],
    ['E = 1320 × 2 = 2640 bit', t('Read from the circular buffer', 'Đọc từ bộ đệm vòng')],
    ['G = 2640 bit', t('CSI takes part of the budget', 'CSI chiếm một phần quỹ bit')],
  ][step]
  let art = path('M151 47V319', 'muted', 1.8, 'none', '3 6')
  art += rows
    .map(([name, caption, bits], i) => {
      const active = step === i
      const y = 51 + i * 65
      const tone = ['blue', 'orange', 'violet', 'green', 'blue'][i]
      const width = (310 * bits) / Math.max(encoded, capacity)
      return (
        tag(151, y, 212, name, tone, active) +
        text(293, y - 8, caption, 16, active ? 'ink' : 'muted', false, 'start') +
        box(293, y + 4, 310, 14, 'paper', 'edge', 3) +
        box(293, y + 4, width, 14, tone + '-soft', tone, 3, 1.3) +
        (active ? packet(`M293 ${y + 11}h${width}`, tone) : '') +
        text(711, y + 16, bits + ' bit', 17, active ? 'ink' : 'muted', true, 'end')
      )
    })
    .join('')
  art +=
    box(97, 352, 566, 82, 'paper', 'edge', 12) +
    text(380, 385, output[0], 19, 'ink', true) +
    text(380, 414, output[1], 17, 'muted')
  return {
    art,
    metrics: [
      ['TBS', payload + ' bit'],
      ['Zc', String(lifting)],
      ['QPSK', '1320 RE'],
    ],
  }
}

function constellation(pairs) {
  const points = {
    '00': [453, 137, '(+1 + j) / √2'],
    10: [307, 137, '(−1 + j) / √2'],
    11: [307, 281, '(−1 − j) / √2'],
    '01': [453, 281, '(+1 − j) / √2'],
  }
  const [firstX, firstY] = points[pairs[0]]
  const [lastX, lastY] = points[pairs[1]]
  return (
    path('M254 209H506M380 100V318', 'muted') +
    text(521, 215, 'I', 18, 'ink', true) +
    text(380, 90, 'Q', 18, 'ink', true) +
    Object.entries(points)
      .map(([value, [x, y]]) => {
        const color = ['blue', 'violet'][pairs.indexOf(value)] || 'muted'
        return (
          path(`M${x} 209V${y}H380`, 'edge', 1.4, 'none', '5 4') +
          dot(x, y, color, color === 'muted' ? 5 : 9) +
          text(x < 380 ? x - 31 : x + 31, y + 6, value, 17, color, true)
        )
      })
      .join('') +
    packet(`M${firstX} ${firstY}L${lastX} ${lastY}`, 'orange') +
    pairs
      .map((pair, i) => tag(233 + i * 294, 381, 250, pair + ' → ' + points[pair][2], i ? 'violet' : 'blue'))
      .join('')
  )
}

function pusch({ step, t, select }) {
  const dft =
    step >= 2 &&
    select('waveform', t('Waveform', 'Dạng sóng'), [
      ['cp', 'CP-OFDM'],
      ['dft', 'DFT-s-OFDM'],
    ]) === 'dft'
  let art = text(
    380,
    39,
    [
      t('Scrambling example', 'Ví dụ xáo trộn bit'),
      t('QPSK constellation', 'Chòm sao QPSK'),
      t('From symbols to subcarriers', 'Từ ký hiệu đến sóng mang con'),
      t('Pilot pattern · one port', 'Mẫu tín hiệu tham chiếu · một cổng'),
      t('One PRB of the PUSCH allocation', 'Một PRB trong tài nguyên PUSCH'),
    ][step],
    21
  )
  if (step < 2) {
    const input = select('bits', t('Input', 'Đầu vào'), [
      ['1011', '1011'],
      ['0010', '0010'],
      ['1000', '1000'],
    ])
    const mask = '0110'
    const output = Array.from(input, (bit, i) => (bit === mask[i] ? '0' : '1')).join('')
    const metrics = [
      [t('Input', 'Đầu vào'), input],
      [t('Mask', 'Chuỗi xáo trộn'), mask],
      [t('Output', 'Đầu ra'), output],
    ]
    if (step === 1) {
      return { art: art + constellation([output.slice(0, 2), output.slice(2)]), metrics }
    }
    art += metrics
      .map(([name, bits], row) => {
        const y = [123, 199, 303][row]
        const color = ['blue', 'orange', 'green'][row]
        return (
          text(221, y + 7, name, 18, 'ink', false, 'end') +
          repeat(4, (k) => {
            const x = 287 + k * 72
            return (
              box(x - 26, y - 26, 52, 52, color + '-soft', color, 8) +
              text(x, y + 9, bits[k], 25, 'ink', true)
            )
          })
        )
      })
      .join('')
    art +=
      path('M235 249H554') +
      packet('M235 249H554', 'orange') +
      text(586, 208, '⊕', 32) +
      text(380, 386, input + ' XOR ' + mask + ' = ' + output, 20, 'ink', true)
    return { art, metrics }
  }
  if (step === 2) {
    art +=
      text(173, 107, 'QPSK', 20, 'blue', true) +
      text(587, 107, t('Subcarriers', 'Sóng mang con'), 20, 'violet')
    for (let i = 0; i < 4; i++) {
      const y = 150 + 52 * i
      art += tag(173, y, 76, 'd' + i, 'blue') + tag(587, y, 76, 'z' + i, 'violet')
      if (dft) {
        art +=
          path(`M211 ${y}H325M435 ${y}H549`, 'muted', 1.5) +
          repeat(4, (k) => path(`M325 ${y}L435 ${150 + 52 * k}`, 'edge', 1.5))
      } else {
        art += arrow(211, 549, y, 'blue', i === 0)
      }
    }
    if (dft) {
      art +=
        path('M211 150H325L435 306H549', 'violet', 2.5) +
        packet('M211 150H325L435 306H549', 'violet') +
        tag(380, 228, 102, 'DFT', 'orange')
    }
    art +=
      text(
        380,
        379,
        dft ? t('DFT-s-OFDM · 120-point DFT', 'DFT-s-OFDM · DFT 120 điểm') : 'CP-OFDM · z = d',
        19,
        'ink',
        true
      ) +
      text(
        380,
        410,
        t('Four entries shown from the 120-tone allocation', 'Minh hoạ bốn phần tử trong 120 sóng mang con'),
        16,
        'muted'
      )
  } else {
    const prb = Number(select('prb', 'PRB', repeatOptions(10, 10)))
    const tones = t('BWP tones ', 'Sóng mang BWP ') + 12 * prb + '–' + (12 * prb + 11)
    art +=
      text(380, 73, 'PRB ' + prb + ' · ' + tones + ' · ' + (dft ? 'DFT-s-OFDM' : 'CP-OFDM'), 17, 'muted') +
      text(47, 118, '11', 16, 'muted', true) +
      text(47, 326, '0', 16, 'muted', true) +
      text(47, 219, 'k', 17, 'ink', true)
    for (let s = 0; s < 14; s++) {
      const x = 78 + s * 44
      art += repeat(12, (k) => {
        const y = 100 + (11 - k) * 19
        const tone = s === 2 ? (k % 2 === 0 ? 'orange' : 'muted') : 'blue'
        const active = s < 12 && (step === 4 || s === 2)
        const fill = s === 2 && k % 2 ? 'edge' : tone + '-soft'
        return (
          box(x, y, 41, 16, active ? fill : 'paper', active ? tone : 'edge', 2, 1) +
          (s === 2 && k % 2 ? path(`M${x + 12} ${y + 3}l17 10`, 'muted', 1.1) : '')
        )
      })
      art += text(x + 20, 353, s, 16, s === 2 ? 'orange' : 'muted', true)
    }
    art +=
      packet(step === 3 ? 'M187 319V107' : 'M78 91H604', step === 3 ? 'orange' : 'blue') +
      text(380, 379, t('OFDM symbol', 'Ký hiệu OFDM'), 16, 'muted') +
      tag(150, 413, 162, t('Data', 'Dữ liệu'), 'blue', step === 4) +
      tag(380, 413, 162, 'DM-RS', 'orange') +
      tag(610, 413, 162, t('Reserved', 'Dành riêng'), 'violet', false)
  }
  return {
    art,
    metrics: [
      ['PUSCH', '10 PRB'],
      [t('Transform', 'Biến đổi'), dft ? 'DFT' : t('Off', 'Tắt')],
      ['PT-RS', t('Off', 'Tắt')],
    ],
  }
}

function repeatOptions(start, length) {
  return Array.from({ length }, (_, i) => [String(i + start), String(i + start)])
}

function slotStrip(count, y, start, active, period, offset) {
  const w = 640 / count
  const label = ['D', 'D', 'D', 'S', 'U']
  return repeat(count, (i) => {
    const x = 60 + i * w
    const highlighted = period ? i % period === offset : i === active
    const emphasize = highlighted ? 'ink' : 'muted'
    const tone = label[i % 5] === 'U' ? 'green' : 'blue'
    return (
      box(
        x,
        y,
        w - 3,
        35,
        highlighted ? tone + '-soft' : 'paper',
        highlighted ? tone : 'edge',
        5,
        highlighted ? 2 : 1.4
      ) +
      text(x + w / 2 - 1, y + 24, label[i % 5], 18, emphasize, true) +
      text(x + w / 2 - 1, y + 58, start + i, 16, emphasize, true)
    )
  })
}

function sounding({ step, t, select }) {
  const offset = Number(select('offset', t('Comb offset', 'Độ lệch lược'), repeatOptions(0, 2)))
  const period = Number(
    select('period', t('Period', 'Chu kỳ'), [
      ['10', t('10 slots', '10 khe')],
      ['5', t('5 slots', '5 khe')],
    ])
  )
  const headline = [
    t('Periodic SRS · slot offset 4', 'SRS định kỳ · độ lệch 4 khe'),
    '4 PRB × 12 / 2 = 24 RE',
    t('Last symbol · index 13', 'Ký hiệu cuối · chỉ số 13'),
    t('Estimate at pilot tones', 'Ước lượng tại các sóng mang SRS'),
    t('Compare the four PRBs', 'So sánh bốn PRB'),
  ][step]
  let art =
    text(380, 34, headline, 21) +
    slotStrip(15, 57, 0, 0, period, 4) +
    text(
      380,
      156,
      step < 3
        ? t('SRS in symbol 13', 'SRS tại ký hiệu 13')
        : t('Estimated amplitude · illustration', 'Biên độ ước lượng · minh hoạ'),
      18
    )
  const rowWidth = 13
  const response = (k) => 0.67 + 0.22 * Math.cos(k / 5) - 0.11 * Math.sin(k / 3)
  for (let rb = 0; rb < 4; rb++) {
    const x = 68 + rb * 156
    art +=
      box(x, 183, 155, 140, step === 4 && rb === 2 ? 'green-soft' : 'paper', 'edge', 3, 1) +
      text(x + 77, 350, 'PRB ' + rb, 16, 'muted', true)
    art += repeat(12, (i) => {
      const k = 12 * rb + i
      const px = x + rowWidth * i
      const pilot = k % 2 === offset
      const height = step < 3 ? 111 : response(k) * 126
      if (step >= 3 && !pilot) return ''
      return (
        box(
          px + 1,
          310 - height,
          10,
          height,
          pilot ? 'green-soft' : 'paper',
          pilot ? 'green' : 'edge',
          2,
          1.2
        ) + (step >= 3 ? dot(px + 6, 310 - height, 'green', 3.7) : '')
      )
    })
  }
  if (step === 2) {
    art += repeat(14, (i) => {
      const x = 72 + i * 44
      const selected = i === 13
      return (
        box(x, 376, 41, 33, selected ? 'green-soft' : 'paper', selected ? 'green' : 'edge', 5) +
        text(x + 20, 398, i, 16, selected ? 'green' : 'muted', true)
      )
    })
    art += text(380, 434, t('OFDM symbol', 'Ký hiệu OFDM'), 16, 'muted') + packet('M662 419V406', 'green')
  } else {
    const toneIndices = 'k = ' + offset + ', ' + (offset + 2) + ', ' + (offset + 4) + ', …, ' + (46 + offset)
    art +=
      packet(`M${74 + offset * 13} 178h598`, 'green') +
      text(380, 404, step < 3 ? toneIndices : 'Ĥ[k] = Y[k] / X[k]', 20, 'ink', true)
  }
  return {
    art,
    metrics: [
      ['SRS', period * 0.5 + ' ms'],
      ['Comb', '2'],
      [t('Pilots', 'Tín hiệu mẫu'), '24 RE'],
    ],
  }
}

function scheduling({ step, t, select }) {
  const large =
    select('buffer', t('UE buffer', 'Bộ đệm UE'), [
      ['large', t('Large', 'Nhiều dữ liệu')],
      ['small', t('Small', 'Ít dữ liệu')],
    ]) === 'large'
  const prbs = large ? 10 : 4
  const rows = [
    ['ul', 'PUCCH · SR', t('Uplink resources requested', 'Yêu cầu tài nguyên đường lên')],
    ['dl', 'PDCCH · DCI 0_0', t('Initial grant', 'Cấp phát ban đầu')],
    ['ul', 'PUSCH · BSR', large ? t('Large queue', 'Hàng đợi dài') : t('Small queue', 'Hàng đợi ngắn')],
    [
      'dl',
      'PDCCH · DCI 0_1',
      t('Example grant using SRS', 'Ví dụ cấp phát dựa trên SRS') + ' · ' + prbs + ' PRB',
    ],
    ['ul', 'PUSCH · UL-SCH', t('Transmit scheduled bytes', 'Gửi dữ liệu đã được cấp phát')],
  ]
  return {
    art: sequence(rows, step),
    metrics: [
      ['SR', 'PUCCH'],
      ['BSR', 'PUSCH'],
      [t('Grant', 'Cấp phát'), prbs + ' PRB'],
    ],
  }
}

function csi({ step, t, select }) {
  const best = Number(
    select('beam', t('Stronger beam', 'Búp sóng mạnh'), [
      ['1', '1'],
      ['0', '0'],
    ])
  )
  const heading = step === 0 ? 'SSB' : 'CSI-RS'
  const detail = ['CRI = ' + best, 'RI = 2', 'PMI', 'CQI = 10']
  let art = ''
  for (const beam of [0, 1]) {
    const selected = beam === best
    const color = selected ? 'green' : 'muted'
    const bend = beam ? 310 : 1
    const y = beam ? 263 : 51
    const route = `M172 155Q380 ${bend} 585 155`
    art += path(
      route + `Q380 ${bend + (beam ? -56 : 56)} 172 155Z`,
      selected ? 'green' : 'edge',
      1.4,
      selected ? 'green-soft' : 'paper'
    )
    if (selected || step === 0) art += packet(route, color)
    art += text(380, y, heading + ' ' + beam, 19, color, true)
    if (step > 0) {
      art += text(380, beam ? y + 29 : y + 81, selected ? '−72 dBm' : '−88 dBm', 17, color, true)
    }
  }
  art +=
    radioNode(104, 226, tower, 0.72) +
    radioNode(656, 226, phone, 0.72) +
    text(104, 304, 'gNB', 19, 'ink', true) +
    text(656, 304, 'UE', 19, 'ink', true) +
    text(
      380,
      178,
      [
        t('Sweep two beams', 'Quét hai búp sóng'),
        t('Compare power', 'So sánh công suất'),
        t('Select resource', 'Chọn tài nguyên'),
        t('Choose rank and precoder', 'Chọn hạng và bộ tiền mã hoá'),
        t('Report channel quality', 'Báo cáo chất lượng kênh'),
      ][step],
      18
    )
  if (step >= 2) art += arrow(660, 100, 346, 'blue', true)
  else art += text(380, 352, t('CSI feedback', 'Phản hồi CSI'), 17, 'muted')
  art += detail
    .map((value, i) => tag(152 + 152 * i, 397, 135, value, 'blue', step >= [2, 3, 3, 4][i]))
    .join('')
  return {
    art,
    metrics: [
      [t('Beam', 'Búp sóng'), String(best)],
      ['CSI-RSRP', step ? '−72 dBm' : '—'],
      ['CQI', step >= 4 ? '10' : '—'],
    ],
  }
}

function mimo({ step, t, select }) {
  const rank = Number(
    select('rank', t('Rank', 'Hạng'), [
      ['2', '2'],
      ['1', '1'],
    ])
  )
  const layerY = rank === 2 ? [150, 268] : [209]
  const colors = ['blue', 'violet']
  let art =
    text(
      380,
      39,
      [
        t('Two antennas at each end', 'Hai ăng-ten ở mỗi đầu'),
        t('Distribute the modulation symbols', 'Phân phối ký hiệu điều chế'),
        t('Weight and combine layers', 'Gán trọng số và ghép lớp'),
        t('Propagation through the channel', 'Lan truyền qua kênh'),
        t('Recover the layers', 'Khôi phục các lớp'),
      ][step],
      21
    ) +
    text(106, 95, t('Layers', 'Lớp'), 18) +
    text(350, 95, t('Transmit', 'Phát'), 18) +
    text(632, 95, t('Receive', 'Thu'), 18)
  for (let i = 0; i < 2; i++) {
    const y = 150 + i * 118
    art +=
      arrow(391, 590, y, 'orange', step === 0 || step >= 3) +
      text(490, y - 14, i ? '× 0.8' : '× 1', 17, 'muted', true) +
      tag(350, y, 82, 'x' + i, 'orange', step >= 2) +
      tag(632, y, 82, 'y' + i, 'green', step >= 3)
    art += layerY
      .map((layer, j) => {
        const link = `M170 ${layer}L309 ${y}`
        return path(link, step >= 2 ? colors[j] : 'edge', 2) + (step >= 1 ? packet(link, colors[j]) : '')
      })
      .join('')
  }
  layerY.forEach((y, i) => {
    const values = rank === 2 ? ['d0, d2, …', 'd1, d3, …'][i] : 'd0, d1, …'
    art += tag(106, y, 128, values, colors[i], step >= 1) + text(106, y + 44, 's' + i, 17, colors[i], true)
  })
  art +=
    tag(240, 209, 50, 'W', 'violet', step >= 2) +
    tag(490, 209, 60, 'H', 'green', step >= 3) +
    text(222, 363, rank === 2 ? 'W = ½' : 'W = 1/√2', 20, 'ink', true, 'end') +
    path('M245 324H235V384H245M318 324H328V384H318', 'ink', 2.2)
  for (let i = 0; i < 2; i++) {
    art += text(rank === 2 ? 260 : 281, 348 + 26 * i, 1, 20, 'blue', true)
    if (rank === 2) art += text(302, 348 + 26 * i, i ? '−1' : '1', 20, 'violet', true)
  }
  if (step === 4 && rank === 2) {
    art +=
      text(526, 347, 's0 = y0 + y1 / 0.8', 18, 'blue', true) +
      text(526, 374, 's1 = y0 − y1 / 0.8', 18, 'violet', true)
  } else {
    art += text(526, 361, step < 3 ? 'x = W · s' : 'y = H · x + n', 20, 'ink', true)
  }
  art += text(
    380,
    422,
    step === 4 && rank === 2
      ? t('Ideal recovery without noise', 'Khôi phục lý tưởng khi không có nhiễu')
      : t('Illustrative weights and channel', 'Ví dụ trọng số và kênh truyền'),
    16,
    'muted'
  )
  return {
    art,
    metrics: [
      ['MIMO', '2 × 2'],
      ['RI', String(rank)],
      ['W', '2 × ' + rank],
    ],
  }
}

function initialAccess({ step, t, select }) {
  const pci = select('pci', 'PCI', [
    ['17', '17'],
    ['18', '18'],
  ])
  const preamble = select('preamble', 'Preamble', [
    ['7', '7'],
    ['13', '13'],
  ])
  const rows = [
    ['dl', 'SSB · PSS + SSS', `PCI = 3 × ${Math.floor(pci / 3)} + ${pci % 3} = ${pci}`],
    ['dl', 'PBCH · MIB', 'pdcch-ConfigSIB1'],
    ['dl', 'PDCCH → PDSCH · SIB1', 'SI-RNTI · RACH-ConfigCommon'],
    ['both', 'Msg1 · PRACH   /   Msg2 · RAR', 'Preamble ' + preamble + ' · RAPID ' + preamble],
    ['both', 'Msg3 · PUSCH   /   Msg4 · PDSCH', t('Contention resolution', 'Phân giải tranh chấp')],
  ]
  return {
    art: sequence(rows, step),
    metrics: [
      ['PCI', pci],
      ['DM-RS', 'v = ' + (pci % 4)],
      ['RAPID', preamble],
    ],
  }
}

function connectedData({ step, t, select }) {
  const start = Number(
    select('start', t('First slot', 'Khe đầu'), [
      ['0', '0'],
      ['10', '10'],
    ])
  )
  const feedback = select('harq', 'HARQ-ACK', [
    ['ack', 'ACK'],
    ['nack', 'NACK'],
  ])
  const offsets = [0, 0, 4, 5, 9]
  const slot = start + offsets[step]
  const rows = [
    ['dl', 'DCI 1_0 · PDCCH', t('Downlink assignment', 'Cấp phát đường xuống')],
    ['dl', 'PDSCH · DL-SCH', 'K0 = 0'],
    ['ul', 'PUCCH · ' + (feedback === 'ack' ? 'ACK' : 'NACK'), 'K1 = 4'],
    ['dl', 'DCI 0_0 · PDCCH', t('Uplink grant', 'Cấp phát đường lên')],
    ['ul', 'PUSCH · UL-SCH', 'K2 = 4'],
  ]
  const labelled = rows.map(([direction, name, description], i) => [
    direction,
    name,
    t('Slot ', 'Khe ') + (start + offsets[i]) + '  ·  ' + description,
  ])
  const art = sequence(labelled, step, true) + slotStrip(10, 359, start, offsets[step])
  return {
    art,
    metrics: [
      ['Slot', String(slot)],
      [t('Time', 'Thời gian'), slot * 0.5 + ' ms'],
      [t('Direction', 'Hướng'), rows[step][0].toUpperCase()],
    ],
  }
}

const diagrams = {
  7: [prach, randomAccess],
  8: [uci, pucch],
  9: [ulSch, pusch],
  10: [sounding, scheduling],
  11: [csi, mimo],
  12: [initialAccess, connectedData],
}

export function uplink(moduleNumber, lessonIndex, stepIndex, lang, params = {}) {
  const controls = []
  const t = (en, vi) => (lang === 1 ? vi : en)
  function select(key, label, options) {
    const selected = options.find(([id]) => id === params[key])
    const value = (selected ?? options[0])[0]
    controls.push({ key, label, options, value })
    return value
  }
  const draw = diagrams[moduleNumber][lessonIndex]
  const { art, metrics } = draw({ step: stepIndex, t, select })
  const svg = `<svg viewBox="0 0 760 450" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`
  return { svg, metrics, controls }
}
