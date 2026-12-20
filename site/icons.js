const strokes = {
  book: 'M12 6Q8 3 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14',
  lab: 'M9 3h6m-5 0v7L4 20q0 1 2 1h12q2 0 2-1l-6-10V3M8 14h8',
  practice: 'M9 5H6q-2 0-2 2v13q0 1 2 1h12q2 0 2-2V7q0-2-2-2h-3M10 3h4q1 0 1 1v3H9V4q0-1 1-1Zm-2 11 3 3 5-6',
  library: 'M4 4v16M8 4v16m4-15 4-1 5 15-4 1z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  panel: 'M4 4h16q1 0 1 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 1-2ZM9 4v16',
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  left: 'm15 6-6 6 6 6',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  moon: 'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c-5 4-5 16 0 20 5-4 5-16 0-20Z',
  replay: 'M4 11a8 8 0 1 1 2 7M4 5v6h6',
  play: 'M6 4l13 8-13 8Z',
  pause: 'M8 5v14m8-14v14',
  expand: 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  shrink: 'M4 10h6V4m4 0v6h6m0 4h-6v6m-4 0v-6H4',
  check: 'm4 12 5 5L20 6',
  close: 'm6 6 12 12M6 18 18 6',
  layers: 'm2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  sliders: 'M3 7h2m4 0h12M3 17h12m4 0h2M9 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm10 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  link: 'M14 4h6v6M11 13l9-9m-1 10v5q0 1-2 1H5q-1 0-1-1V7q0-2 2-2h4',
  code: 'm7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14',
  bulb: 'M9 18h6c0-4 4-4 4-9a7 7 0 0 0-14 0c0 5 4 5 4 9ZM10 21h4',
  flag: 'M5 21V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0',
  route: 'm3 8 5-5m-5 5 5 5M3 8h13a5 5 0 1 1 0 10h-6',
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2',
  antenna:
    'm8 21 4-12 4 12M9 18h6m-8-8q-2-3 0-6m10 6q2-3 0-6M4 13Q0 7 4 1m16 12q4-6 0-12M14 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  server: 'M4 4h16v6H4Zm0 10h16v6H4ZM7 7h1m-1 10h1',
}
export function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${name === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${name === 'pause' ? 3.4 : 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${strokes[name]}"/></svg>`
}
export function folder(color, open) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${color}" stroke="#34312a" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">
    <path d="M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z"/>
    ${open ? '<path d="M2 19 5 10h18l-3 10H3Z"/>' : ''}
  </svg>`
}
