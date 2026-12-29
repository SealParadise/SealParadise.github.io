// All three poses share eyes, accessories and markings. The two 480px
// halves of a 960 × 570 photo can double as matching portraits.
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const use = (name, x = 0, y = 0) => `<use href="#pup-${name}" x="${x}" y="${y}"/>`
const ink = '#284456'

// These offsets are for wearing each accessory. The icons use the very
// same geometry with a tighter viewBox, without any offsets.
export const hats = {
  plain: {},
  daisy: { size: 88, fit: 'translate(-88 -119) rotate(-15)' },
  mail: { size: 133, fit: 'translate(-9 -136) rotate(-7)' },
  bow: { size: 90, fit: 'translate(-82 -123) rotate(-28)' },
  straw: { size: 179, fit: 'translate(0 -122) rotate(-3)' },
  wool: { size: 134, fit: 'translate(-12 -122) rotate(-8) scale(1 .88)' }
}

export function daisyPin() {
  return `<g id="hat-daisy" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
      <g fill="#84c47c" stroke="#34685d">
        <path d="M3 5Q-64 30-81-25Q-35-40 3 5ZM-4 11Q53 26 70-31Q28-34-4 11Z"/>
        <path d="M-58-13-6 8 47-12" fill="none" stroke-width="3"/>
      </g>
      <g stroke="#956e46" fill="#fffdf3">
        ${repeat(10, i => `<ellipse cy="-29" rx="14" ry="27" transform="rotate(${i*36})"/>`)}
      </g>
      <circle r="23" fill="#ffbc39" stroke="#b76829"/>
      <path d="M-11-7Q-8-14 2-13" fill="none" stroke="#fff29a" stroke-width="6"/>
      <path d="M2 9h.5m9-11h.5" stroke="#e78c25"/>
    </g>`
}

function wardrobe() {
  return `${daisyPin()}
    <g id="hat-mail" stroke="#183954" stroke-linejoin="round" stroke-linecap="round" stroke-width="5">
      <path d="M-94 7C-144-19-111-67-63-81Q-16-103 35-93C134-79 154-14 96 8Z" fill="#355a83"/>
      <path d="M-104-29Q-89-70-14-80" fill="none" stroke="#6388ae" stroke-width="9"/>
      <path d="M53-84Q116-54 79-17L106-2Q140-49 53-84Z" fill="#24476c" stroke="none"/>
      <path d="M-98-7Q0-38 99-7L92 19Q0-2-92 19Z" fill="#eb6250"/>
      <path d="M-83 15Q-44 63 31 48Q80 40 89 16Q0-15-83 15Z" fill="#1d344d"/>
      <path d="M-91 5Q4-21 93 5" fill="none" stroke="#faca70" stroke-width="5"/>
      <g fill="#ffe393" stroke="#71412d" stroke-width="3">
        <path d="M-16-47H-53Q-52-39-45-38Q-42-24-19-24M16-47H53Q52-39 45-38Q42-24 19-24"/>
        <rect x="-24" y="-52" width="48" height="34" rx="5" fill="#ffefb2"/>
        <path d="M-22-49 0-32 22-49" fill="none"/>
        <circle cx="-89" cy="6" r="6"/><circle cx="89" cy="6" r="6"/>
      </g>
    </g>
    <g id="hat-bow" stroke="#973f41" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M0 6Q-5 39-30 55L-37 35-62 39Q-32 18-28-7M0 8Q8 39 42 56L43 33 65 28Q33 17 23-9" fill="#d74845"/>
      <path d="M-5-6Q-78-83-85-27T-66 30Q-37 34-4 12M6-6Q72-74 82-29T69 29Q41 37 4 13" fill="#fc7064"/>
      <path d="M-67-18Q-69-39-52-31M46-30Q63-40 66-23" stroke="#ffb295" stroke-width="8" fill="none"/>
      <path d="M-36-3-5 5 36-5M-8 4-37 12M14 4 37 10" fill="none"/>
      <rect x="-19" y="-16" width="38" height="36" rx="12" fill="#ff9271"/>
    </g>
    <g id="hat-straw" stroke="#82512e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cy="10" rx="172" ry="37" fill="#d89045"/>
      <path d="M-110 1Q-97-96-24-99Q4-89 32-99Q100-86 110 1Z" fill="#f2bb62"/>
      <path d="M-86-50Q-7-74 87-49M-71-68Q-7-89 73-68" stroke="#ffe79b" stroke-width="6" stroke-dasharray="10 10" fill="none"/>
      <path d="M-109-24Q-6-56 105-26L112 0H-114Z" fill="#dc5841"/>
      <path d="M-171 16Q-176-19-8-20Q170-20 172 13Q1-3-171 16Z" fill="#ffdf8f"/>
      <path d="M-139 0Q-6-25 140-1" stroke-width="4" stroke-dasharray="10 12" stroke="#d99b49" fill="none"/>
      <use href="#hat-daisy" transform="translate(-91 -24) rotate(-17) scale(.52)"/>
    </g>
    <g id="hat-wool" stroke="#27565b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-104 3C-95-66-50-101 11-98Q91-93 107 2Z" fill="#47a4a4"/>
      <path d="M-66-17Q-51-81-13-94M-24-21Q-18-85 1-96M25-20Q31-76 12-96M68-18Q60-83 18-94" stroke="#8bd2bb" fill="none" stroke-width="7"/>
      <path d="M-109-16Q-4-44 112-14Q123-12 121 12Q120 32 106 31Q0 5-102 31Q-119 32-119 11Q-122-11-109-16Z" fill="#167577"/>
      <path d="M-101 9Q-12-14 102 9" stroke="#ffedaa" stroke-width="12" stroke-dasharray="2 21" fill="none"/>
      <path d="M-10-82Q-25-87-19-100Q-29-112-15-118Q-12-134 5-129Q20-137 26-120Q44-122 38-104Q50-90 30-85Q24-70 9-78Q-3-66-10-82Z" fill="#ffe59a" stroke="#9f632f"/>
    </g>`
}

function features() {
  return `<radialGradient id="pup-eye-color" cx=".42" cy=".28" r=".73">
      <stop stop-color="#344154"/><stop offset=".65" stop-color="#152936"/><stop offset="1" stop-color="#528197"/>
    </radialGradient>
    <g id="pup-eye">
      <ellipse cy="4" rx="20" ry="24" fill="#fff9e9"/>
      <ellipse rx="20" ry="23" fill="url(#pup-eye-color)" stroke="#172e42" stroke-width="4.5"/>
      <circle cx="-6" cy="-9" r="7" fill="#fff"/>
      <circle cx="8" cy="9" r="3.5" fill="#beefff"/>
    </g>
    <path id="pup-happy" d="M-22 6Q-1-18 22 6" stroke="${ink}" stroke-width="9" stroke-linecap="round" fill="none"/>
    <g id="pup-nose">
      <path d="M-24-2C-26-19 25-18 24-2Q23 9 6 15Q0 18-7 15Q-23 8-24-2Z" fill="#263d4c" stroke="#1b3043" stroke-width="4"/>
      <path d="M-13-5q7-4 13-3" stroke="#8497a2" stroke-width="5" stroke-linecap="round"/>
    </g>
    <g id="pup-muzzle">
      <path d="M-67 17C-64-7-39-16-4-8C39-19 67 1 68 26C66 67 12 56 0 49C-27 65-73 48-67 17Z" fill="#fffcf0"/>
      <g stroke="#866f60" stroke-width="5" stroke-linecap="round">
        <path d="M-43 14h.4m13-5h.4m-6 16h.4M43 14h.4m-13-5h-.4m6 16h.4"/>
      </g>
      <path d="M-42 31Q-13 48 0 20Q12 48 42 31M0 21V12" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
      ${use('nose')}
    </g>
    <g id="pup-whisker" fill="none" stroke="#4a6571" stroke-linecap="round" stroke-width="3.6">
      <path d="M-47 8Q-112-3-177 6M-50 21Q-125 22-192 53M-46 35Q-108 48-161 88"/>
    </g>`
}

const markings = `<g fill="#7292aa" opacity=".68">
    <path d="M-149-8q-11-24 11-40t19 18q-11 20-30 22ZM-105-91q18-28 40-19t5 22q-34 17-45-3Z"/>
    <ellipse cx="-131" cy="27" rx="15" ry="12"/>
    <ellipse cx="-103" cy="-56" rx="10" ry="8"/>
    <ellipse cx="-31" cy="-92" rx="13" ry="8"/>
    <ellipse cx="-138" cy="97" rx="16" ry="23"/>
    <circle cx="-108" cy="112" r="9"/>
  </g>`

function fur(kind) {
  const snowy = kind === 'white'
  const colour = `url(#fur-${kind})`
  return `<radialGradient id="fur-${kind}" cx=".53" cy=".37" r=".65">
      <stop stop-color="${snowy ? '#fffffb' : '#eff6f2'}"/>
      <stop offset=".68" stop-color="${snowy ? '#fffced' : '#bad2db'}"/>
      <stop offset="1" stop-color="${snowy ? '#c5e3eb' : '#7fa2be'}"/>
    </radialGradient>
    <g id="pup-${kind}">
      <path d="M-193 197C-178 138-167 78-167 23C-166-80-95-151-3-151C86-151 159-89 166 14Q166 103 196 197Z" fill="${colour}" stroke="${ink}" stroke-width="7"/>
      <path d="M-137-42Q-113-112-32-133" stroke="#fffff5" opacity=".85" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M-147 47Q-109 145 1 137Q118 145 149 48L177 173H-175Z" fill="#b7d3de" opacity=".32"/>
      <path d="M-105 165Q0 95 115 165Z" fill="#fffdf4" opacity=".82"/>
      ${snowy ? '' : markings + `<g transform="scale(-1 1)">${markings}</g>`}
    </g>
    <g id="pup-${kind}-side">
      <path d="M-231 192C-191 119-183 94-176 17C-171-81-111-151-12-150Q105-151 140-29Q145-10 165 13Q187 41 164 69Q149 97 74 122Q78 140 122 191Z" stroke="${ink}" stroke-width="7" fill="${colour}"/>
      <path d="M-144-40Q-107-121-44-128" stroke="#fffdf2" stroke-width="11" opacity=".82" fill="none" stroke-linecap="round"/>
      <path d="M71 120Q-27 113-66 86Q-11 150 85 145Z" fill="#849db3" opacity=".33"/>
      ${snowy ? '' : markings}
    </g>
    <g id="pup-${kind}-paw" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="19" cy="53" rx="70" ry="19" fill="#763a2f" opacity=".22"/>
      <path d="M-44-26C-80 12-62 49-20 53Q4 68 18 54Q37 63 49 52C86 43 52 1 21-20" fill="${colour}" stroke="${ink}" stroke-width="7"/>
      <path d="M-20 49q-10-14-8-23M19 50Q7 41 6 29M48 47 36 31" stroke="#7795a4" stroke-width="4.5" fill="none"/>
    </g>
    <g id="pup-${kind}-wave" stroke-linecap="round">
      <path d="M-155 138C-201 127-249-13-208-16Q-199-25-184-11Q-136 4-116 91" fill="${colour}" stroke="${ink}" stroke-width="7"/>
      <path d="M-206-11q-1 23 12 36M-181-5q3 15 10 25" stroke="#7897a7" stroke-width="4.5" fill="none"/>
      <path d="M-203-54l-3-17m23 20 9-29m9 37 15-14" stroke="#fffdf2" stroke-width="8" fill="none"/>
    </g>`
}

function face(eyes) {
  return `<g>
    <path d="M-91-43q9-11 25-8M91-43q-9-11-25-8" stroke="#65808e" fill="none" stroke-width="5" stroke-linecap="round"/>
    ${use(eyes[0], -74, -7)}${use(eyes[1], 74, -7)}
    <ellipse cx="-98" cy="36" rx="30" ry="15" fill="#ffac91" opacity=".75"/>
    <ellipse cx="98" cy="36" rx="30" ry="15" fill="#ffac91" opacity=".75"/>
    ${use('muzzle', 0, 17)}${use('whisker', 0, 18)}
    <g transform="scale(-1 1)">${use('whisker', 0, 18)}</g>
  </g>`
}

function profile() {
  return `<g id="pup-nuzzle">
    <path d="M101-9Q124 1 162 21Q182 41 161 67C132 101 58 86 63 33Q68-10 101-9Z" fill="#fffcf0"/>
    <path d="M163 44Q143 76 110 57" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
    <path d="M140 22Q157 12 178 23Q189 44 163 49Q149 46 140 22Z" fill="${ink}"/>
    <path d="M149 26h7" stroke="#8197a9" stroke-width="4" stroke-linecap="round"/>
    ${use('happy', 43, -7)}
    <ellipse cx="15" cy="36" rx="33" ry="16" fill="#ffa085" opacity=".72"/>
    <path d="M99 21h.4m-15 8h.4m19 5h.4" stroke="#866f60" stroke-width="5" stroke-linecap="round"/>
    <path d="M109 37Q41 18-54 39M98 48Q25 46-57 82M103 63Q17 76-25 119" stroke="#496677" stroke-width="3.8" fill="none" stroke-linecap="round"/>
  </g>`
}

export function pups(initialHat) {
  const fitted = Object.entries(hats).map(([id, { fit }]) => fit
    ? `<use id="wear-${id}" href="#hat-${id}" transform="${fit}"/>`
    : `<g id="wear-${id}"/>`).join('')
  return wardrobe() + fitted + features() + fur('white') + fur('grey') + profile() +
    `<g id="pup-smile">${face(['eye','eye'])}</g>
     <g id="pup-wink">${face(['happy','eye'])}</g>
     <g id="pup-laugh">${face(['happy','happy'])}</g>
     <g id="pup-little" transform="translate(878 526) rotate(-14) scale(.4)">
       ${use('white')}${use('smile')}
       <use data-hat="white" href="#wear-${initialHat}"/>
       ${use('white-wave')}
     </g>
     <g id="pup-rail">
       <path d="M0 480H960V570H0Z" stroke="#704532" stroke-width="6" fill="#ecad63"/>
       <path d="M0 486H960V510H0Z" fill="#ffd893"/>
       <path d="M0 516H960M97 551h132m161-18h135m-79 12h38m292 4h160M0 532h86m595 18h44m-427-30-7 50m357-50 7 50" stroke="#b16c40" stroke-width="5" fill="none" stroke-linecap="round"/>
       <path d="M18 497h95m221 2h273m240-3h83" stroke="#fff4cc" stroke-width="7" stroke-linecap="round"/>
     </g>`
}

function model(kind, shot, hat, x) {
  const grey = kind === 'grey'
  const side = shot === 2
  const wave = !side && grey === (shot === 1)
  const angle = side ? 0 : wave ? 5 : -5
  const expression = side ? 'nuzzle' : shot === 1 ? (grey ? 'wink' : 'laugh') : 'smile'
  const body = `<g transform="translate(${grey ? 960-x : x} 329) scale(${grey ? -1 : 1} 1)">
      <g transform="rotate(${angle})">
        ${use(kind + (side ? '-side' : ''))}
        ${use(expression)}
        <use data-hat="${kind}" href="#wear-${hat}"/>
      </g>
      ${wave ? use(kind + '-wave') : ''}
    </g>`
  const paws = `<g transform="translate(${grey ? 960-x : x} 475) scale(${grey ? -1 : 1} 1)">
      ${wave ? '' : use(kind + '-paw', side ? -138 : -105)}
      ${use(kind + '-paw', side ? 24 : 98, 5)}
    </g>`
  return { body, paws }
}

export function pose(shot, pair, portrait = false) {
  // Let their noses meet in the third photo. For a circular profile picture
  // sit each pup back in the middle of its own half of the frame.
  const x = shot === 2 && !portrait ? 302 : 249
  const white = model('white', shot, pair[0], x)
  const grey = model('grey', shot, pair[1], x)
  return white.body + grey.body + use('rail') + white.paws + grey.paws
}
