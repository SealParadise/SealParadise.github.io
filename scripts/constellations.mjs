// The telescope, its little index, and the printed stamps all use the same
// 400-unit disc. A route is a string of point indices, never a puzzle order.
import { parse } from 'yaml'
import { read } from './content.mjs'

const drawings = {
  plane: {
    points: [[54,167],[307,81],[260,300],[187,238],[133,289],[130,206]],
    routes: ['0123450','513'],
    color: '#bceeff',
    paper: 'M54 167L307 81 260 300 187 238 133 289 130 206Z',
    light: 'M54 167L307 81 130 206ZM133 289L187 238 166 221Z',
    detail: 'M133 289L166 221 187 238M130 206L166 221M93 247L62 270M114 281L94 298'
  },
  tower: {
    points: [[115,310],[145,185],[145,115],[200,60],[255,115],[255,185],[285,310]],
    routes: ['01234560','24','15'],
    color: '#ffc2a0',
    paper: 'M115 310L145 185V115L200 60L255 115V185L285 310ZM159 128H241V175H159Z',
    light: 'M145 115L200 60 255 115ZM124 271L131 243 259 203 266 230Z',
    detail: 'M118 185H282M132 179V158M268 179V158M200 60V40M183 309V281A17 17 0 0 1 217 281V309M136 149L72 123M136 156L54 170M264 149L328 123M264 156L346 170M95 310H305M192 145Q200 130 208 145T200 166T192 145Z'
  },
  sail: {
    points: [[56,228],[190,228],[341,228],[272,301],[126,301],[190,60],[285,178],[83,175]],
    routes: ['012340','1571','561'],
    color: '#b7e9ff',
    paper: 'M56 228H341L272 301H126ZM190 60L83 175 190 228ZM190 60L285 178 190 228Z',
    light: 'M190 60L285 178 190 228ZM82 255H315L304 267H94Z',
    detail: 'M190 60V43L239 55 190 67M130 281H270M109 323Q129 311 149 323T189 323T229 323T269 323T309 323M155 207L134 225M267 194L280 224'
  },
  fish: {
    points: [[45,201],[123,125],[210,130],[270,199],[338,135],[338,265],[208,269],[121,266]],
    routes: ['0123670','3453'],
    color: '#94f1db',
    paper: 'M45 201Q99 91 210 130Q245 145 270 199Q245 253 208 269Q106 301 45 201M270 199Q305 160 338 135Q319 201 338 265Z',
    light: 'M123 125Q162 76 229 93L208 130ZM129 268L176 311L199 269ZM270 199L338 135L338 265Z',
    detail: 'M129 130Q165 194 127 265M84 192Q96 176 109 192M153 204Q167 186 193 194L175 223ZM218 169L232 184M218 208L232 223M62 215Q85 223 90 211M80 115A10 10 0 1 0 80 135A10 10 0 1 0 80 115'
  },
  book: {
    points: [[69,119],[200,143],[331,119],[331,265],[200,294],[69,265]],
    routes: ['0123450','14'],
    color: '#ffdc9f',
    paper: 'M69 119Q152 94 200 143Q251 94 331 119V265Q265 241 200 294Q135 241 69 265Z',
    light: 'M200 143Q251 94 331 119V265Q265 241 200 294ZM112 111L112 193L129 178L145 193L145 113Z',
    detail: 'M69 143L49 150V284Q133 266 185 310H215Q269 266 351 284V150L331 143M229 163Q266 140 303 154M229 192Q266 169 303 183M229 220Q246 208 277 209M98 212Q133 201 173 225M98 234Q133 224 173 247'
  },
  daisy: {
    points: [[200,200],[200,75],[308,137],[308,263],[200,325],[92,263],[92,137]],
    routes: ['102','304','506'],
    color: '#ffe595',
    paper: flower(),
    light: 'M200 161A39 39 0 1 1 200 239A39 39 0 1 1 200 161',
    detail: 'M200 161A39 39 0 1 1 200 239A39 39 0 1 1 200 161'
  },
  tea: {
    points: [[77,129],[254,129],[321,142],[316,219],[251,221],[210,288],[135,288],[86,211]],
    routes: ['012345670','14','74'],
    color: '#aae4c6',
    paper: 'M77 129H254Q271 257 210 288H135Q77 263 77 129',
    light: 'M83 193H254Q249 273 210 288H135Q91 267 83 193Z',
    detail: 'M128 111C153 93 99 86 125 65M168 107C205 83 133 69 172 42M208 108Q225 94 207 72M254 159C333 123 328 211 255 201M69 303Q166 337 288 303M155 256L138 237C128 217 153 215 155 228C160 213 185 219 173 237Z'
  },
  seal: {
    points: [[69,180],[119,102],[200,69],[281,102],[331,180],[299,253],[200,292],[101,253]],
    routes: ['012345670'],
    color: '#dceaff',
    paper: 'M200 69C50 69 8 285 200 292C392 285 350 69 200 69Z',
    light: 'M131 163a14 17 0 1 0 28 0a14 17 0 1 0-28 0ZM241 163a14 17 0 1 0 28 0a14 17 0 1 0-28 0ZM181 192Q200 182 219 192Q213 209 200 211Q187 209 181 192M105 268C44 307 109 357 139 282M295 268C356 307 291 357 261 282Z',
    detail: 'M141 154l-3 6M251 154l-3 6M200 211Q183 243 157 219M200 211Q217 243 243 219M135 210L63 198M135 220L55 230M135 229L78 256M265 210L337 198M265 220L345 230M265 229L322 256M124 299L113 317M276 299L287 317'
  }
}

function flower() {
  let petals = ''
  for (let i = 0; i < 6; i++) {
    const angle = Math.PI / 3 * i
    const turn = (x, y) => Math.round(200 + x * Math.cos(angle) - y * Math.sin(angle)) + ' ' +
      Math.round(200 + x * Math.sin(angle) + y * Math.cos(angle))
    petals += 'M' + turn(-15,-29) + 'C' + turn(-132,-158) + ' ' + turn(132,-158) + ' ' + turn(15,-29) + 'Z'
  }
  return petals
}

export const stars = parse(read('content/observatory.yml')).map(s => ({ ...s, ...drawings[s.id] }))
export const starPath = id => '/assets/art/stars/' + id + '.svg'

// Hide the ink until every vertex has been found. The same SVG is still
// legible as a little illustration in print or when scripting is disabled.
export function starDrawing({ points, routes, color, paper, light, detail }) {
  const edge = (i, j) => `<path data-join="${i} ${j}" pathLength="1" d="M${points[i]}L${points[j]}"/>`
  const join = route => [...route.slice(1)].map((p, i) => edge(route[i], p)).join('')
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g class="star-ink" fill="${color}" stroke="${color}" stroke-width="3.5">
      <path d="${paper}" fill-rule="evenodd" fill-opacity=".13"/>
      <path d="${light}" fill-opacity=".43"/>
      <path d="${detail}" fill="none" stroke="#ffe5ad" stroke-width="4"/>
    </g>
    <g stroke="#fff0c3" stroke-width="2.6" class="star-links">${routes.map(join).join('')}</g>
    <g class="star-spots" fill="#fff5d2">
      ${points.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="8"/>`).join('')}
    </g>
  </g>`
}

export function starStamp(item) {
  const dust = [[25,28],[214,78],[49,190],[146,192],[182,57],[70,48],[37,152],[100,13],[24,107],[229,163]]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="252" height="222" viewBox="0 0 252 222">
  <defs><radialGradient id="night"><stop stop-color="#36598b"/><stop offset="1" stop-color="#142c55"/></radialGradient></defs>
  <rect width="252" height="222" fill="url(#night)"/>
  <g stroke="#f9da99" fill="none"><rect x="8" y="8" width="236" height="206" rx="8"/>
  <circle cx="126" cy="111" r="94" opacity=".42" stroke-dasharray="2 5"/></g>
  <g fill="#ffefb1">${dust.map(([x,y],i) => `<circle cx="${x}" cy="${y}" r="${1 + i % 3 * .6}"/>`).join('')}
  <path d="M35 43l4 12 11 3-11 3-4 12-3-12-12-3 12-3zM208 153l3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/></g>
  <g transform="translate(16 1) scale(.55)">${starDrawing(item)}</g>
</svg>\n`
}
