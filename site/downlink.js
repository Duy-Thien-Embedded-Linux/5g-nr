// Figures use a common 760 × 450 coordinate system. Counts are per antenna port.
function text(x, y, value, size = 18, color = 'ink', anchor = 'middle', weight = 600) {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="var(--${color})" text-anchor="${anchor}" font-weight="${weight}">${value}</text>`
}
function rect(x, y, w, h, tone = 'blue', active = true, r = 8) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke="var(--${active ? tone : 'edge'})" stroke-width="1.6" fill="var(--${active ? tone + '-soft' : 'paper'})"/>`
}
function tag(x, y, w, label, tone = 'blue', active = true, size = 17) {
  return (
    rect(x - w / 2, y - 18, w, 36, tone, active, 9) + text(x, y + 6, label, size, active ? tone : 'muted')
  )
}
function line(d, color = 'ink', width = 2, attrs = '') {
  return `<path d="${d}" fill="none" stroke="var(--${color})" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`
}
function flow(d, tone = 'orange') {
  return (
    line(d, 'muted', 1.6, 'stroke-dasharray="5 6"') +
    `<circle class="traveler" r="6" fill="var(--${tone})" stroke="var(--paper)" stroke-width="2" style="offset-path:path('${d}')"/>`
  )
}
function options(key, label, values, value) {
  return { key, label, options: values.map((v) => (Array.isArray(v) ? v : [String(v), String(v)])), value }
}
function figure(art, controls, metrics) {
  return { svg: `<svg viewBox="0 0 760 450">${art}</svg>`, controls, metrics }
}
function repeat(count, callback) {
  return Array.from({ length: count }, (_, i) => callback(i)).join('')
}
function splitStation(step, t, control) {
  let art = chartTitle(
    t('Who handles each layer?', 'Khối nào xử lý từng lớp?'),
    step === 0
      ? t('One central unit and two distributed units', 'Một khối tập trung và hai khối phân tán')
      : t('Control plane and user plane', 'Mặt phẳng điều khiển và mặt phẳng người dùng')
  )
  if (step === 0) {
    art += rect(245, 105, 270, 85, 'violet') + text(380, 138, 'gNB-CU', 22, 'violet')
    art += text(380, 169, control ? 'RRC  ·  PDCP' : 'SDAP  ·  PDCP')
    for (const direction of [-1, 1]) {
      const x = 380 + direction * 172
      art += flow(`M${380 + direction * 64} 190V232H${x}V277`)
      art += text(x, 215, control ? 'F1-C' : 'F1-U', 16)
      art +=
        rect(x - 120, 277, 240, 84, 'green') +
        text(x, 310, 'gNB-DU ' + (direction === 1 ? '2' : '1'), 21, 'green')
      art += text(x, 341, 'RLC  ·  MAC  ·  PHY')
    }
    art += text(380, 413, t('F1 divides PDCP from RLC', 'F1 phân tách PDCP và RLC'), 18, 'muted')
  } else {
    art += tag(208, 107, 160, 'AMF', 'blue', control) + tag(552, 107, 160, 'UPF', 'green', !control)
    art += line('M330 235H430', 'violet') + text(380, 219, 'E1', 17, 'violet')
    for (const [x, active, plane, name, layers, ng] of [
      [208, control, 'blue', 'CU-CP', 'RRC  ·  PDCP', 'N2'],
      [552, !control, 'green', 'CU-UP', 'SDAP  ·  PDCP', 'N3'],
    ]) {
      const route = `M${x} 125V359`
      art += active ? flow(route, plane) : line(route, 'edge')
      art += text(x + 18, 163, ng, 17, 'muted', 'start')
      art += rect(x - 122, 193, 244, 84, plane, active) + text(x, 226, name, 20, plane) + text(x, 254, layers)
      art += text(x + 18, 324, name === 'CU-CP' ? 'F1-C' : 'F1-U', 17, 'muted', 'start')
    }
    art += rect(86, 359, 588, 60, 'orange') + text(380, 396, 'gNB-DU   ·   RLC   ·   MAC   ·   PHY', 20)
  }
  return art
}
function chartTitle(title, subtitle) {
  return text(380, 37, title, 23) + text(380, 66, subtitle, 17, 'muted')
}
function stack(step, t, p) {
  const control = p.plane ? p.plane === 'cp' : step === 2
  const plane = control ? 'cp' : 'up'
  const controls = [
    options(
      'plane',
      t('Plane', 'Mặt phẳng'),
      [
        ['up', t('User', 'Người dùng')],
        ['cp', t('Control', 'Điều khiển')],
      ],
      plane
    ),
  ]
  const metrics = [
    ['F1', control ? 'F1-C' : 'F1-U'],
    ['NG', control ? 'NG-C' : 'NG-U'],
    [t('Endpoint', 'Điểm cuối'), control ? 'AMF' : 'UPF'],
  ]
  if (step < 2) return figure(splitStation(step, t, control), controls, metrics)
  const blocks = control
    ? ['NAS', 'RRC', 'PDCP', 'RLC', 'MAC', 'PHY']
    : ['IP', 'SDAP', 'PDCP', 'RLC', 'MAC', 'PHY']
  const owner = control ? 'CU-CP' : 'CU-UP'
  const down = step >= 3
  const trace = control ? ['UE', 'DU', 'CU-CP', 'AMF'] : ['UE', 'DU', 'CU-UP', 'UPF']
  let art = chartTitle(
    t('Inside a split gNB', 'Bên trong gNB phân tách'),
    down ? trace.reverse().join(' → ') : trace.join(' → ')
  )
  art +=
    text(143, 108, 'UE', 21, 'blue') +
    text(414, 108, 'gNB', 21, 'orange') +
    text(655, 108, '5GC', 21, 'violet')
  for (let i = 0; i < 6; i++) {
    const y = 143 + i * 47
    const color = i < 3 ? 'violet' : 'green'
    art += tag(143, y, 140, blocks[i], 'blue')
    if (i) art += tag(383, y, 128, blocks[i], color, step !== 4 || i >= 4)
    if (i > 0 && i < 5) art += line(`M213 ${y}H319`, 'muted', 1.2, 'stroke-dasharray="5 5"')
  }
  art += flow(down ? 'M319 378H213' : 'M213 378H319') + text(266, 405, 'Uu', 16)
  art += rect(459, 172, 81, 83, 'violet') + text(499, 220, owner, 17, 'violet')
  art += rect(459, 266, 81, 130, 'green') + text(499, 336, 'DU', 18, 'green')
  art += text(257, 261, control ? 'F1-C' : 'F1-U', 16, 'orange')
  art += line('M295 260h253', 'orange', 2, 'stroke-dasharray="5 5"')
  art += tag(655, 143, 117, control ? 'AMF' : 'UPF', 'violet')
  art +=
    flow(down ? 'M655 163V218H540' : 'M540 218H655V163') + text(610, 205, control ? 'N2' : 'N3', 16, 'violet')
  art += text(380, 437, step === 4 && !control ? 'DTCH → DL-SCH → PDSCH' : 'CU-CP  ↔  E1  ↔  CU-UP', 18)
  return figure(art, controls, metrics)
}
function ofdm(step, t, p) {
  const spacing = Number(p.scs || 30),
    slots = spacing / 15,
    duration = 1 / slots
  const useful = (1000 / spacing).toFixed(2)
  let art = ''
  if (step < 2) {
    art = chartTitle(
      t('Building one OFDM symbol', 'Tạo một ký hiệu OFDM'),
      t('Two tones, one useful interval', 'Hai sóng con trong cùng khoảng hữu ích')
    )
    const start = step === 0 ? 110 : 160,
      end = 693
    if (step === 1) art += rect(117, 94, 43, 271, 'orange', true, 3) + text(139, 86, 'CP', 15, 'orange')
    for (let i = 0; i < 3; i++) {
      const y = 135 + i * 92
      art += text(53, y + 5, ['f₁', 'f₂', 'Σ'][i], 21) + line(`M${start} ${y}H${end}`, 'edge', 1)
      let d = ''
      for (let x = step ? 117 : start; x <= end; x++) {
        const phase = (2 * Math.PI * (x - start)) / (end - start)
        const values = [Math.sin(phase * 3), Math.sin(phase * 4)]
        const amp = i < 2 ? values[i] * 31 : (values[0] + values[1]) * 19
        d += (d ? 'L' : 'M') + x + ' ' + (y - amp).toFixed(2)
      }
      art += line(d, ['blue', 'violet', 'green'][i], 3)
    }
    art += flow(`M${start} 378H${end}`) + text((start + end) / 2, 408, `1 / Δf = ${useful} µs`, 18)
  } else {
    art = chartTitle(
      t('Zoom into a radio frame', 'Phóng to khung vô tuyến'),
      '10 ms · 10 ' + t('subframes', 'khung con')
    )
    const strips = [
      [10, t('Subframe', 'Khung con'), '1 ms', 'blue'],
      [slots, t('Slot', 'Khe'), duration + ' ms', 'green'],
      [14, t('OFDM symbol', 'Ký hiệu OFDM'), t('Normal CP', 'CP thường'), 'orange'],
    ]
    strips.forEach(([count, name, readout, tone], i) => {
      const y = 115 + i * 114,
        w = 660 / count
      if (i < 2) art += line(`M50 ${y + 52}v62M${50 + w} ${y + 52}L710 ${y + 114}`, 'edge', 1.5)
      art += text(50, y - 12, name, 17, tone, 'start') + text(710, y - 12, readout, 17, 'muted', 'end')
      art += repeat(
        count,
        (j) =>
          rect(50 + j * w, y, w - 3, 52, tone, j === 0 || i === 2, 5) +
          text(50 + (j + 0.5) * w, y + 33, j, 17)
      )
      if (i === step - 2) art += flow(`M54 ${y + 45}H704`, tone)
    })
    art += text(380, 436, t('One frame', 'Một khung') + ' = ' + slots * 10 + ' ' + t('slots', 'khe'), 19)
  }
  return figure(
    art,
    [
      options(
        'scs',
        'SCS',
        [15, 30, 60].map((n) => [String(n), n + ' kHz']),
        spacing
      ),
    ],
    [
      ['μ', Math.log2(slots)],
      ['Slot', duration + ' ms'],
      [t('Useful symbol', 'Ký hiệu hữu ích'), useful + ' µs'],
    ]
  )
}
function resourceGrid(step, t, p) {
  const start = Number(p.start || 8),
    length = Number(p.band || 24)
  const close = step < 2
  const rows = close ? 12 : 51
  const wholeSlot = close && p.selection === 'slot'
  const x = 113,
    y = 99,
    dx = 39,
    dy = 271 / rows
  let art = chartTitle(
    close
      ? t('One physical resource block', 'Một khối tài nguyên vật lý')
      : t('Carrier and bandwidth part', 'Sóng mang và phần băng thông'),
    close ? '12 × 14 = 168 RE' : `20 MHz · SCS 30 kHz · 51 RB · BWP ${start}…${start + length - 1}`
  )
  for (let k = 0; k < rows; k++) {
    const top = y + dy * (rows - 1 - k)
    if (close || k % 10 === 0) art += text(x - 13, top + dy * 0.5 + 5, k, 15, 'muted', 'end')
    for (let l = 0; l < 14; l++) {
      let color = wholeSlot ? 'blue-soft' : 'line'
      if (close && (step ? k < 12 && l < 2 : k === 5 && l === 2)) color = 'blue'
      if (!close) {
        if (k >= start && k < start + length) color = step === 2 ? 'blue-soft' : 'green-soft'
        if (step === 4 && k >= start && k < start + 10 && l >= 2) color = 'blue'
      }
      art += `<rect x="${x + l * dx}" y="${top}" width="${dx - 1.5}" height="${dy - 1}" rx="1" fill="var(--${color})"><title>${close ? 'k' : 'CRB'} ${k} · l = ${l}</title></rect>`
      if (!close && color === 'blue' && (l === 2 || l === 11)) {
        art += `<rect x="${x + l * dx}" y="${top}" width="${dx - 1.5}" height="${(dy - 1) / 2}" fill="var(--orange)"><title>DM-RS · 6 RE</title></rect>`
      }
    }
  }
  art += repeat(14, (i) => text(x + dx * (i + 0.5), y - 9, i, 16, 'muted'))
  art += text(383, 404, t('OFDM symbol', 'Ký hiệu OFDM') + ' (l) →', 17)
  art +=
    '<g transform="translate(42 230) rotate(-90)">' +
    text(0, 0, close ? t('Subcarrier', 'Sóng mang con') + ' (k) →' : 'CRB →', 17) +
    '</g>'
  if (!close)
    art +=
      line(`M667 ${y + (rows - start - length) * dy}h10v${length * dy}h-10`, 'green', 2.5) +
      text(705, y + (rows - start - length / 2) * dy + 5, 'BWP', 15, 'green')
  const controls = close
    ? [
        options(
          'selection',
          t('View', 'Chế độ'),
          [
            ['lesson', t('Example', 'Ví dụ')],
            ['slot', t('Whole slot', 'Cả khe')],
          ],
          p.selection || 'lesson'
        ),
      ]
    : [
        options('start', t('Start CRB', 'CRB đầu'), [0, 8, 16, 20], start),
        options('band', 'BWP (RB)', [12, 24, 30], length),
      ]
  const metrics = close
    ? [
        ['1 RB', '360 kHz'],
        [t('Selected', 'Đã chọn'), p.selection === 'slot' ? '168 RE' : step ? '24 RE' : '1 RE'],
      ]
    : step === 4
      ? [
          ['DM-RS', '120 RE'],
          ['PDSCH', '1,320 RE'],
        ]
      : [
          ['51 RB', '18.36 MHz'],
          ['BWP', (length * 0.36).toFixed(2) + ' MHz'],
        ]
  art += flow('M113 382H658', 'blue')
  return figure(art, controls, metrics)
}

// TS 38.211 §7.4.2. Shift the two maximal-length sequences before BPSK mapping.
function sequence(seed, tap) {
  const x = [...seed]
  for (let i = 0; i < 120; i++) x.push(x[i] ^ x[i + tap])
  return x
}
function syncSequences(group, sector) {
  const x = sequence([0, 1, 1, 0, 1, 1, 1], 4)
  const a = sequence([1, 0, 0, 0, 0, 0, 0], 4),
    b = sequence([1, 0, 0, 0, 0, 0, 0], 1)
  const m0 = 15 * Math.floor(group / 112) + 5 * sector,
    m1 = group % 112
  const pss = x.map((_, i) => 1 - 2 * x[(i + 43 * sector) % 127])
  const sss = a.map((_, i) => (1 - 2 * a[(i + m0) % 127]) * (1 - 2 * b[(i + m1) % 127]))
  return { pss, sss, m0, m1 }
}
function signals(step, t, p) {
  const group = Number(p.group || 5),
    sector = Number(p.sector || 2)
  const { pss, sss, m0, m1 } = syncSequences(group, sector)
  const pci = 3 * group + sector
  let art = chartTitle(
    t('Two sequences identify the cell', 'Hai chuỗi xác định ô'),
    t('127 BPSK values per sequence', '127 giá trị BPSK mỗi chuỗi')
  )
  for (const [values, name, tone, y] of [
    [pss, 'PSS', 'blue', 155],
    [sss, 'SSS', 'violet', 294],
  ]) {
    const detail =
      name === 'PSS'
        ? 'NID₂ = ' + sector + '   ·   Δ = ' + 43 * sector
        : 'NID₁ = ' + group + '   ·   m₀ = ' + m0 + '   ·   m₁ = ' + m1
    art += text(72, y - 50, name, 19, tone, 'start') + text(686, y - 50, detail, 16, 'muted', 'end')
    art += text(47, y - 23, '+1', 16) + text(47, y + 34, '−1', 16)
    art += line(`M72 ${y}H686`, 'muted', 1)
    art += repeat(
      127,
      (i) =>
        `<rect x="${72 + i * 4.85}" y="${values[i] === 1 ? y - 32 : y}" width="4.2" height="32" rx="1" fill="var(--${tone})" opacity="${step < 2 === (name === 'PSS') || step === 4 ? 1 : 0.48}"><title>${name}[${i}] = ${values[i]}</title></rect>`
    )
    art += flow(`M72 ${y + 43}H686`, tone)
  }
  art += tag(380, 399, 350, `PCI = 3 × ${group} + ${sector} = ${pci}`, 'orange', true, 20)
  return figure(
    art,
    [options('sector', 'NID₂', [0, 1, 2], sector), options('group', 'NID₁', [0, 5, 112, 214, 335], group)],
    [
      ['PSS', '127 RE'],
      ['SSS', '127 RE'],
      ['PCI', pci],
    ]
  )
}
function search(step, t, p) {
  const shift = Number(p.delay || 24),
    offset = Number(p.offset || 3)
  const { pss } = syncSequences(5, 2)
  let art = chartTitle(
    t('Finding the PSS peak', 'Tìm đỉnh tương quan PSS'),
    t('Normalized correlation · illustrative receiver', 'Tương quan chuẩn hóa · máy thu minh họa')
  )
  const x = 88,
    y = 298
  art += repeat(
    5,
    (i) => line(`M88 ${y - 48 * i}H694`, 'edge', 1) + text(72, y - 48 * i + 5, i / 4, 15, 'muted', 'end')
  )
  for (let sector = 0; sector < 3; sector++) {
    const seq = syncSequences(5, sector).pss
    const values = Array.from({ length: 65 }, (_, lag) => {
      const sum = seq.reduce((acc, v, i) => acc + v * (pss[i + lag - shift] || 0), 0)
      return Math.abs(sum) / 127
    })
    const tone = ['green', 'violet', 'orange'][sector]
    const d = values.map((v, i) => (i ? 'L' : 'M') + (x + i * 9.4) + ' ' + (y - 192 * v).toFixed(1)).join('')
    art += line(d, tone, 2.5) + tag(200 + sector * 180, 398, 155, 'PSS ' + sector, tone)
  }
  art += repeat(9, (i) => text(x + 75.2 * i, 321, i * 8, 16, 'muted'))
  art += text(385, 353, t('Delay in samples →', 'Độ trễ theo mẫu →'), 17)
  const px = x + shift * 9.4
  art += `<circle class="wave" cx="${px}" cy="106" r="7" fill="var(--orange)"/>`
  art += tag(px + 79, 116, 127, 'n = ' + shift, 'orange')
  const degrees = offset * 12
  art += text(599, 143, 'Δφ = ' + degrees + '°', 18, 'blue')
  art += line(
    `M599 205l${41 * Math.cos((degrees * Math.PI) / 180)} ${-41 * Math.sin((degrees * Math.PI) / 180)}`,
    'blue',
    4
  )
  art += '<circle cx="599" cy="205" r="41" fill="none" stroke="var(--blue)" stroke-width="1.4"/>'
  return figure(
    art,
    [
      options('delay', t('Delay', 'Trễ'), [8, 24, 40], shift),
      options('offset', 'Δf (kHz)', [-6, 0, 3, 6], offset),
    ],
    [
      [t('Peak', 'Đỉnh'), 'PSS 2'],
      ['Δφ', degrees + '°'],
      [step >= 3 ? 'PCI' : 'NID₂', step >= 3 ? 17 : 2],
    ]
  )
}
function ssb(step, t, p) {
  const pci = Number(p.pci || 17),
    v = pci % 4
  const colors = ['blue', 'green', 'orange', 'violet', 'surface']
  const counts = [0, 0, 0, 0, 0]
  let art = chartTitle(
    t('One SS/PBCH block', 'Một khối SS/PBCH'),
    '240 ' + t('subcarriers', 'sóng mang con') + ' × 4 ' + t('symbols', 'ký hiệu') + ' · 7.2 MHz'
  )
  for (let l = 0; l < 4; l++) {
    const y = 112 + l * 60
    art += text(62, y + 28, 'l = ' + l, 16, 'ink')
    for (let k = 0; k < 240; k++) {
      const sync = k >= 56 && k <= 182
      let type
      if (l === 0) type = sync ? 0 : 4
      else if (l === 2 && k >= 48 && k < 192) type = sync ? 1 : 4
      else type = k % 4 === v ? 2 : 3
      counts[type]++
      const on = step === 0 || step === 4 || type === step - 1
      art += `<rect x="${103 + 2.5 * k}" y="${y}" width="2.55" height="44" opacity="${on ? 1 : 0.19}" fill="var(--${colors[type]})"><title>k = ${k} · ${['PSS', 'SSS', 'DM-RS', 'PBCH', '0'][type]}</title></rect>`
    }
  }
  for (const k of [0, 56, 182, 239]) art += text(103 + 2.5 * k, 98, k, 16)
  art += flow('M103 341H703', 'blue')
  art += text(400, 369, t('Subcarrier index k →', 'Chỉ số sóng mang con k →'), 17)
  art += ['PSS', 'SSS', 'DM-RS', 'PBCH']
    .map((name, i) => tag(133 + 165 * i, 408, 152, name + ' · ' + counts[i], colors[i], true, 16))
    .join('')
  return figure(
    art,
    [options('pci', 'PCI', [16, 17, 18, 19], pci)],
    [
      ['v', v],
      [t('Zero REs', 'RE đặt 0'), counts[4]],
      ['PBCH', counts[3] * 2 + ' bit'],
    ]
  )
}

function pipeline(stages, step, t, sub) {
  let art = chartTitle(t('Processing chain', 'Chuỗi xử lý'), sub)
  art += flow('M79 232H675')
  const tones = ['blue', 'green', 'violet', 'orange', 'green']
  stages.forEach(([title, value], i) => {
    const x = 92 + i * 144,
      y = i % 2 ? 292 : 129
    const tone = tones[i],
      active = step === i
    art += line(`M${x} 232V${y + (i % 2 ? -4 : 82)}`, active ? tone : 'muted', 1.6)
    art += rect(x - 66, y, 132, 78, tone, active, 10)
    art +=
      text(x, y + 29, title, 16, active ? tone : 'ink') + text(x, y + 58, value, 18, active ? tone : 'muted')
    art += `<circle cx="${x}" cy="232" r="16" fill="var(--${active ? tone : 'paper'})" stroke="var(--${tone})" stroke-width="1.8"/>`
    art += text(x, 238, i + 1, 17, active ? 'paper' : tone)
  })
  return art
}
function broadcast(step, t, p) {
  const id = Number(p.coreset || 0),
    duration = id === 5 ? 3 : 2
  const stages = [
    ['PBCH', '864 bit'],
    ['MIB · PDCCH', '2 × 4 bit'],
    ['CORESET 0', `24 × ${duration}`],
    ['SearchSpace 0', 'n₀ = 0'],
    ['PDSCH', 'SIB1'],
  ]
  let art = pipeline(stages, step, t, t('From the broadcast channel to SIB1', 'Từ kênh quảng bá đến SIB1'))
  art += text(380, 410, `controlResourceSetZero = ${id}   ·   searchSpaceZero = 0`, 17, 'muted')
  return figure(
    art,
    [options('coreset', 'controlResourceSetZero', [0, 5], id)],
    [
      ['RB', 24],
      [t('Symbols', 'Ký hiệu'), duration],
      ['SSB', 0],
    ]
  )
}
function coreset(step, t, p) {
  const level = Number(p.al || 4)
  const start = p.candidate === '1' && level === 4 ? 4 : 0
  let art = chartTitle(
    'CORESET 0 · 24 RB × 2 ' + t('symbols', 'ký hiệu'),
    t('Interleaved mapping · PCI 17', 'Ánh xạ xen kẽ · PCI 17')
  )
  for (let i = 0; i < 8; i++) {
    const mapped = (4 * (i % 2) + Math.floor(i / 2) + 17) % 8
    const x = 71 + mapped * 78
    const used = i >= start && i < start + level
    art += text(x + 37, 110, 'CCE ' + i, 16, used ? 'blue' : 'muted')
    for (let j = 0; j < 6; j++) {
      const visible = step === 1 ? i === start && j === 0 : step === 2 ? i === start : used
      art += rect(x + 25 * (j >> 1), 124 + (j % 2) * 39, 23, 36, 'blue', visible, 3)
    }
    art += text(x + 37, 220, mapped * 3 + '–' + (mapped * 3 + 2), 15, 'muted')
  }
  art += text(380, 250, t('Resource block index →', 'Chỉ số khối tài nguyên →'), 16, 'muted')
  art += text(380, 290, '1 REG · 12 RE', 19)
  art += repeat(12, (k) => {
    const pilot = k % 4 === 1
    return rect(68 + k * 52, 307, 49, 43, pilot ? 'orange' : 'blue', true, 6) + text(92 + k * 52, 334, k, 16)
  })
  art += flow('M68 362H688', 'blue')
  art += tag(242, 392, 212, 'DM-RS · 3 RE', 'orange') + tag(517, 392, 212, 'QPSK · 9 RE', 'blue')
  const controls = [options('al', t('Aggregation', 'Mức kết tập'), [4, 8], level)]
  if (level === 4) controls.push(options('candidate', t('Candidate', 'Ứng viên'), [0, 1], start / 4))
  return figure(art, controls, [
    ['CCE', level],
    ['REG', level * 6],
    ['PDCCH', level * 108 + ' bit'],
  ])
}
function dci(step, t, p) {
  const level = Number(p.al || 4),
    e = level * 108
  const stages = [
    ['DCI 1_0', '37 bit'],
    ['CRC24C', '61 bit'],
    ['Polar', '512 bit'],
    [t('Rate match', 'Phối hợp tốc độ'), e + ' bit'],
    ['QPSK', e / 2 + ' RE'],
  ]
  const art =
    pipeline(stages, step, t, 'SI-RNTI = 0xFFFF   ·   AL ' + level) +
    text(
      380,
      410,
      level === 4 ? t('Puncture 80 bits', 'Bỏ 80 bit') : t('Repeat 352 bits', 'Lặp 352 bit'),
      19,
      'orange'
    )
  return figure(
    art,
    [options('al', t('Aggregation', 'Mức kết tập'), [4, 8], level)],
    [
      ['K', 61],
      ['N', 512],
      ['E', e],
    ]
  )
}

// TS 38.214 §5.1.3.2, small-block branch. Selected grants only require this table prefix.
const smallBlocks = [
  24, 32, 40, 48, 56, 64, 72, 80, 88, 96, 104, 112, 120, 128, 136, 144, 152, 160, 168, 176, 184, 192, 208,
  224, 240, 256, 272, 288, 304, 320, 336, 352, 368, 384, 408, 432, 456, 480, 504, 528, 552, 576, 608, 640,
  672, 704, 736, 768, 808, 848, 888, 928, 984, 1032, 1064, 1128, 1160, 1192, 1224, 1256, 1288, 1320, 1352,
  1416, 1480, 1544, 1608, 1672, 1736, 1800, 1864, 1928, 2024, 2088, 2152, 2216, 2280, 2408, 2472, 2536, 2600,
  2664, 2728, 2792, 2856, 2976, 3104, 3240, 3368, 3496, 3624, 3752, 3824,
]
function transport(step, t, p) {
  const prbs = Number(p.prbs || 10),
    mcs = Number(p.mcs || 0)
  const rate = [120, 157, 193, 251, 308][mcs]
  const re = prbs * (12 * 12 - 12),
    e = re * 2
  const info = (e * rate) / 1024
  const unit = 2 ** Math.max(3, Math.floor(Math.log2(info)) - 6)
  const quantized = Math.max(24, unit * Math.floor(info / unit))
  const size = smallBlocks.find((n) => n >= quantized)
  const bits = size + 16
  const kb = bits > 640 ? 10 : bits > 560 ? 9 : bits > 192 ? 8 : 6
  const z = [
    2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 30, 32, 36, 40, 44, 48, 52,
    56, 60, 64, 72, 80, 88, 96, 104, 112, 120, 128, 144, 160, 176, 192, 208, 224, 240, 256, 288, 320, 352,
    384,
  ].find((n) => n * kb >= bits)
  const stages = [
    ['PDSCH', re + ' RE'],
    ['TB', size + ' bit'],
    ['CRC16', bits + ' bit'],
    ['LDPC · BG2', z * 50 + ' bit'],
    ['QPSK', e + ' bit'],
  ]
  let art = pipeline(stages, step, t, `${prbs} PRB × (12 × 12 − 12) · R = ${rate}/1024`)
  art += text(
    380,
    410,
    `Ninfo = ${Number(info.toFixed(3))}    →    ${quantized}    →    TBS = ${size}`,
    18,
    'orange'
  )
  return figure(
    art,
    [options('prbs', 'PRB', [5, 10, 20, 24], prbs), options('mcs', 'MCS', [0, 1, 2, 3, 4], mcs)],
    [
      ['TBS', size + ' bit'],
      ['Zc', z],
      [t('Coded bits', 'Bit đã mã hóa'), e],
    ]
  )
}
function downlinkAllocation(t, p) {
  const prb = Number(p.prb || 0)
  let art = chartTitle(
    t('Data and DM-RS on one port', 'Dữ liệu và DM-RS trên một cổng'),
    `PRB ${prb} · k = ${12 * prb}…${12 * prb + 11} · ${t('PT-RS off', 'Tắt PT-RS')}`
  )
  for (let l = 0; l < 14; l++) {
    const x = 78 + l * 44
    for (let k = 0; k < 12; k++) {
      const pilot = (l === 2 || l === 11) && k % 2 === 0
      art += rect(x, 97 + (11 - k) * 19, 41, 16, pilot ? 'orange' : 'blue', l >= 2, 2)
    }
    art += text(x + 20, 347, l, 16, 'muted')
  }
  art += text(47, 112, 12 * prb + 11, 16) + text(47, 320, 12 * prb, 16)
  art += flow('M166 88H690', 'blue')
  art += text(380, 376, t('OFDM symbol', 'Ký hiệu OFDM'), 17)
  art += tag(253, 414, 220, 'PDSCH · 132 RE', 'blue') + tag(511, 414, 220, 'DM-RS · 12 RE', 'orange')
  return figure(
    art,
    [
      options(
        'prb',
        'PRB',
        Array.from({ length: 10 }, (_, i) => i),
        prb
      ),
    ],
    [
      ['PDSCH', '10 PRB'],
      ['DM-RS', '120 RE'],
      [t('Data', 'Dữ liệu'), '1,320 RE'],
    ]
  )
}
function modulation(step, t, p) {
  if (step === 4) return downlinkAllocation(t, p)
  const layers = Number(p.layers || 1),
    pair = p.pair || '01'
  if (step === 0) {
    const bits = p.bits || '1101'
    const mask = '1010'
    const output = Array.from(bits, (bit, i) => bit ^ mask[i]).join('')
    let art = chartTitle(
      t('Scrambling a codeword', 'Xáo trộn một từ mã'),
      t('Four illustrative bits from the stream', 'Bốn bit minh họa trong chuỗi')
    )
    for (const [index, value, name, tone] of [
      [0, bits, t('Coded bits', 'Bit mã hóa'), 'blue'],
      [1, mask, t('Example mask', 'Chuỗi ví dụ'), 'orange'],
      [2, output, t('Scrambled bits', 'Bit đã xáo trộn'), 'green'],
    ]) {
      const y = [126, 206, 318][index]
      art += text(213, y + 7, name, 18, 'ink', 'end')
      art += repeat(4, (i) => tag(278 + i * 75, y, 56, value[i], tone, true, 22))
    }
    art += flow('M238 259H548') + text(575, 214, '⊕', 30)
    art += text(380, 403, `${bits} XOR ${mask} = ${output}`, 20)
    return figure(
      art,
      [options('bits', t('Input', 'Đầu vào'), ['1101', '0101', '1010'], bits)],
      [
        [t('Input', 'Đầu vào'), bits],
        [t('Output', 'Đầu ra'), output],
      ]
    )
  }
  const x = 191,
    y = 222
  let art = chartTitle(
    t('From bits to the antenna', 'Từ bit đến ăng-ten'),
    t('QPSK constellation and spatial layers', 'Chòm sao QPSK và các lớp không gian')
  )
  art += line('M51 222H333m-8-5 8 5-8 5M191 359V87m-5 8 5-8 5 8', 'muted', 1.6)
  art += text(343, 227, 'I') + text(209, 100, 'Q')
  for (const bits of ['00', '01', '10', '11']) {
    const px = x + (bits[0] === '0' ? 86 : -86),
      py = y + (bits[1] === '0' ? -86 : 86)
    const active = pair === bits
    if (active) art += line(`M${x} ${y}L${px} ${py}`, 'blue', 3)
    art += `<circle cx="${px}" cy="${py}" r="10" fill="var(--${active ? 'blue' : 'blue-soft'})" stroke="var(--blue)" stroke-width="2"/>`
    art += text(px, py - 20, bits, 19, active ? 'blue' : 'ink')
  }
  art += text(191, 392, t('Scrambled bits', 'Bit đã xáo trộn') + ' · ' + pair, 17)
  const layerName = t('Layer', 'Lớp')
  for (let i = 0; i < layers; i++) {
    const py = layers === 1 ? 220 : 163 + i * 114
    art += tag(435, py, 116, layerName + ' ' + i, 'green')
    art += flow(`M493 ${py}L538 220`)
  }
  art += rect(538, 176, 72, 88, 'orange') + text(574, 227, 'W', 26, 'orange')
  for (let i = 0; i < 2; i++) {
    art += flow(`M610 220L652 ${158 + i * 124}`, 'violet')
    art += tag(688, 158 + i * 124, 72, 'Tx ' + (i + 1), 'violet')
  }
  art += text(559, 354, t('Precoding matrix', 'Ma trận tiền mã hóa') + ' · 2 × ' + layers, 17)
  art += text(559, 390, 1320 / layers + ' ' + t('RE per port', 'RE mỗi cổng'), 17, 'muted')
  return figure(
    art,
    [
      options('pair', t('Bits', 'Bit'), ['00', '01', '10', '11'], pair),
      options('layers', t('Layers', 'Lớp'), [1, 2], layers),
    ],
    [
      ['QPSK', '2 bit/RE'],
      ['Tx', 2],
      [t('Symbols per layer', 'Ký hiệu mỗi lớp'), 1320 / layers],
    ]
  )
}
const scenes = [
  [null, stack],
  [ofdm, resourceGrid],
  [signals, search],
  [ssb, broadcast],
  [coreset, dci],
  [transport, modulation],
]
export function downlink(number, index, step, lang, params) {
  const t = (en, vi) => (lang ? vi : en)
  return scenes[number - 1][index](step, t, params)
}
