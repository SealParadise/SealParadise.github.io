// The same little crew sails the chart and the paper theatre. Keep strokes
// inside the drawing so a paper copy doesn't depend on the page's colours.
export const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('')
export const use = (id, x = 0, y = 0, scale = 1, angle = 0) =>
  `<use href="#sea-${id}" transform="translate(${x} ${y})${angle ? ' rotate(' + angle + ')' : ''}${scale === 1 ? '' : ' scale(' + scale + ')'}"/>`

export const boatIcon = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M3 16h18l-3.5 4h-11ZM11 2v11H3zM14 5v8h6z"/>
  <path d="M2 21q2.5 2 5 0t5 0 5 0 5 0"/>
</svg>`

// A tiny captain for the browser tab. An inline icon also keeps switching
// chart fragments from re-requesting the favicon with caching disabled.
export const captainIcon = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="white" stroke="#143955" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
  <path d="M3 26Q4 7 16 7T29 26Q16 32 3 26Z"/>
  <path d="M10 16v1m12-1v1" stroke-width="3"/>
  <path d="M15 19h2l-1 1zM12 22q2 2 4-1 2 3 4 1"/>
  <path d="M7 21h2m14 0h2" stroke="#ff967b"/>
  <path d="M2 27Q0 17 9 27M23 27Q32 17 30 27"/>
  <path d="M1 27q4 4 8 0 4 4 7 0 4 4 8 0 4 4 7 0" stroke="#1c97ce" fill="none"/>
  <g transform="rotate(-9 16 6)">
    <path d="M9 10Q1 3 12 3h8q11 0 3 7Z"/>
    <path d="M9 9h14q-2 5-14 1Z" fill="#143955"/>
    <circle cx="16" cy="8" r="2.3" fill="#efa62e" stroke="none"/>
  </g>
</svg>`)

function crew() {
  return `<radialGradient id="sea-fur" cx=".42" cy=".34" r=".68">
      <stop stop-color="white"/><stop offset=".6" stop-color="#fffcf1"/><stop offset="1" stop-color="#add7e6"/>
    </radialGradient>
    <g id="sea-eye">
      <ellipse rx="10" ry="11" fill="#1b3041"/>
      <path d="M-6 5q5 5 12 0" stroke="#547385" stroke-width="2.5" fill="none"/>
      <circle cx="-3" cy="-4" r="3.4" fill="white"/><circle cx="4.5" cy="1" r="1.7" fill="#d4f6ff"/>
    </g>
    <g id="sea-cheek" stroke-linecap="round">
      <ellipse cx="-53" cy="18" rx="15" ry="8" fill="#ffab90" opacity=".8"/>
      <path d="M-28 16Q-63 10-94 17M-25 24Q-61 24-95 39M-23 30Q-52 37-77 56" fill="none" stroke="#466172" stroke-width="2"/>
      <path d="M-47-19q6-5 13-3" stroke="#829ba6" stroke-width="3.5" fill="none"/>
    </g>
    <g id="sea-face">
      ${use('cheek')}<g transform="scale(-1 1)">${use('cheek')}</g>
      <path d="M-3 13C-23 1-41 22-28 36Q-15 47 0 38Q20 47 30 34C40 17 18 3-3 13Z" fill="#fffdf3"/>
      <path d="M-20 19h.1m7 5h.1M20 19h.1m-7 5h.1" stroke="#956e58" stroke-width="3" stroke-linecap="round"/>
      <path d="M-20 29Q-4 39 0 23Q5 39 20 29M0 23v-7" stroke="#18364a" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M-12 11C-14 3 14 3 12 11Q9 18 0 19Q-10 17-12 11Z" fill="#1e3545"/>
      <path d="M-6 10q1-2 6-2" stroke="#a0b0b6" stroke-width="2.8" stroke-linecap="round" fill="none"/>
    </g>
    <g id="sea-paw" stroke="#223f50" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-16 1Q-11-24 13-12Q29-3 13 13Q5 21-9 18Q-23 15-16 1Z" fill="url(#sea-fur)"/>
      <path d="M-10 15l3-6m4 8 4-7" stroke="#84acbc" stroke-width="2.5"/>
    </g>
    <g id="sea-cap" stroke="#1e3d50" stroke-width="4" stroke-linejoin="round">
      <path d="M-46 1C-89-27-34-50 7-49Q66-48 61-21Q59-6 42 1Z" fill="#fffdef"/>
      <path d="M-48-25Q-28-41 14-38" stroke="white" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M-46-9Q-4-18 46-10V6Q1-1-45 6Z" fill="#2e6380"/>
      <path d="M-41 6Q-2 35 44 6Q0-3-41 6" fill="#19354d"/>
      <path d="M-42 1Q0-8 41 1" stroke="#ffc560" stroke-width="3.4" fill="none"/>
      <circle r="16" cy="-23" fill="#214660" stroke="#eaad48" stroke-width="3"/>
      <g stroke="#ffe18a" stroke-width="2.7" fill="none" stroke-linecap="round">
        <circle cy="-30" r="3"/><path d="M0-27v14m-5-10H5m-14 4q9 12 18 0m-18 0v4m18-4v4"/>
      </g>
    </g>
    <path id="sea-coat" d="M-92 102Q-76 58-79 2C-79-92 73-103 80 2Q77 57 94 102Z" stroke="#244354" stroke-width="4"/>
    <g id="sea-captain">
      <use href="#sea-coat" fill="url(#sea-fur)"/>
      <path d="M-64 65Q-19 98 56 72L65 99H-64Z" fill="#bedfea" opacity=".56"/>
      ${use('face')}${use('eye',-36,1)}${use('eye',36,1)}${use('cap',-8,-63,1,-9)}
      <path d="M-68 58Q-7 84 74 55L79 70Q10 105-73 76Z" fill="#245273" stroke="#1e4056" stroke-width="3"/>
      <path d="M-65 66Q0 92 72 63" stroke="#fcf6da" stroke-width="3" fill="none"/>
      <path d="M-10 78L8 77 18 103H-21Z" fill="#ef5c45" stroke="#953a30" stroke-width="3"/>
    </g>
    <g id="sea-mate">
      <use href="#sea-coat" fill="#c1dbe2"/>
      <g fill="#789db1">
        <ellipse cx="-45" cy="-44" rx="11" ry="6" transform="rotate(-20 -45 -44)"/>
        <circle cx="-26" cy="-54" r="4"/><ellipse cx="41" cy="-51" rx="10" ry="6" transform="rotate(20 41 -51)"/>
        <ellipse cx="57" cy="-33" rx="7" ry="5"/><circle cx="56" cy="44" r="6"/>
        <ellipse cx="-48" cy="48" rx="8" ry="5"/><circle cx="-63" cy="-19" r="4"/>
      </g>
      ${use('face')}
      <path d="M-47 5q10-15 21 0M26 5q10-15 21 0" stroke="#213a4b" stroke-width="5.2" stroke-linecap="round" fill="none"/>
      <path d="M-78 62Q3 94 73 56L77 78Q12 115-80 82Z" fill="#ee6446" stroke="#a83c36" stroke-width="3"/>
      <path d="m-57 76 12 3m11 2 9 2m12 1 9 1" stroke="#ffce73" stroke-width="5" stroke-linecap="round"/>
    </g>`
}

function skiff() {
  return `<g id="sea-boat" stroke-linejoin="round" stroke-linecap="round">
      <g stroke="#233f55" stroke-width="3.8">
        <path d="M-21-76v114" stroke-width="5"/>
        <path d="M-22-78q17 6 37-2l-6 10 7 8q-18 7-38 1Z" fill="#ee5941"/>
        <path d="M-28-57Q-75-21-75 18H-28Z" fill="#fffcdf"/>
        <path d="M-28-43Q-57-16-61 16H-73Q-64-24-28-54Z" fill="#f59a62" stroke="none"/>
        <path d="M-15-52 38 14H-15Z" fill="#ffda81"/>
      </g>
      ${use('captain',30,-3,.46,6)}
      <path d="M-89 19Q4 32 91 11Q74 59 46 64H-53Q-76 55-89 19Z" stroke="#183952" stroke-width="5" fill="#386782"/>
      <path d="M-84 24Q7 36 86 16L80 30Q2 48-78 38Z" fill="#ffe6a6"/>
      <path d="M-75 43Q3 56 78 36Q72 53 51 65H-52Z" fill="#e35f40" stroke="#183952" stroke-width="3.8"/>
      <path d="M-86 19Q0 33 91 11" fill="none" stroke="#213d50" stroke-width="6"/>
      ${use('paw',14,22,.45,-4)}${use('paw',54,17,.45,-8)}
      <g stroke="#243d51" stroke-width="3" fill="#ffe9a5">
        <circle cx="-48" cy="34" r="6.5"/><circle cx="-25" cy="35" r="6.5"/>
      </g>
      ${use('letter',15,43,.86,-5)}
      <g stroke="#fffcf1" fill="none" stroke-width="5">
        <path d="M-96 58q13 11 27 0 16 12 29 0 14 12 29 0 13 11 26 0 14 11 30 0 16 11 27 0 12 9 22 0"/>
        <path d="M-65 76h25m16-1h5m23 3h43m18-5h8"/>
      </g>
    </g>`
}

function beacon() {
  return `<g id="sea-beacon" stroke="#25495a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-40 24Q-32 8-11 16 15 5 35 22L44 36H-44Z" fill="#76b971"/>
      <path d="M-44 32-36 20-23 25-11 17 10 27 32 20 45 32 39 38H-41Z" fill="#b9ac82"/>
      <path d="M-39 31-34 26-27 29M26 28l6-3 5 5" fill="none" stroke="#ffebaf"/>
      <path d="M-16 30-9-13H10L17 30Z" fill="#fffce9"/>
      <path d="M6-12 10-12 17 29H8Z" fill="#cedde2" stroke="none"/>
      <path d="M-11-2H12L14 10H-13Z" fill="#ed6549"/>
      <path d="M-5 29V20q5-6 10 0v9Z" fill="#ac6849" stroke-width="2"/>
      <rect x="-11" y="-32" width="22" height="17" rx="2" fill="#ffe078"/>
      <path d="M0-39V-45M-17-32-4-41H4L17-32Z" fill="#f05b43"/>
      <path d="M-4-31v13m8-13v13" stroke-width="2"/>
      <path d="M-15-18H15V-12H-15Z" fill="#e6684e"/>
      <path d="M-46 37h86m-60 6H9m7-1h13" fill="none" stroke="#fcffeb" stroke-width="3"/>
    </g>`
}

export function shipyard() {
  return `${crew()}
    <g id="sea-letter" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-18" y="-12.5" width="36" height="25" rx="3.5" fill="#fffae9" stroke="#6d4832"/>
      <path d="m-15-10 15 12 15-12M-15 9l9-8m12 0 9 8" stroke="#d17d54" stroke-width="2" fill="none"/>
      <circle r="4.7" cy="2" fill="#e45738" stroke="#b93b2b" stroke-width="1.4"/>
    </g>
    <path id="sea-bird" d="M-21-6Q-7-6 0 1Q7-6 22-6Q7-2 0 6Q-9-2-21-6Z" fill="#fffced" stroke="#3c6076" stroke-width="1.8" stroke-linejoin="round"/>
    <path id="sea-spark" d="M0-9Q1-1 7 0 1 1 0 9-1 1-7 0-1-1 0-9Z"/>
    <path id="sea-cloud" d="M-89 0Q-78-16-56-14Q-42-40-13-26C0-70 59-53 59-23Q80-24 88 0Z"/>
    ${skiff()}${beacon()}`
}
