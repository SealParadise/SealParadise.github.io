import { repeat, shipyard, use } from './vessel.mjs'
import { daisyPin } from './booth-pups.mjs'

function shoreline() {
  return `<g id="sea-foam" fill="none" stroke="var(--foam)" stroke-width="3.2" stroke-linecap="round">
      <path d="M-15-3q7 6 15 0t15 0M-7 6q7-4 14 0"/>
    </g>
    <g id="sea-pine" stroke="#315f5a" stroke-width="2.4" stroke-linejoin="round">
      <path d="M0 2V-16" stroke-width="4.5"/>
      <path d="M0-55-12-32H-8L-17-20H-11L-21-6Q0-2 20-6L11-20H16L8-32H12Z" fill="#348569"/>
      <path d="M-12-10-4-23h-4l7-12h-3l4-13" fill="none" stroke="#8ec780" stroke-linecap="round"/>
    </g>
    <g id="sea-i">
      <ellipse cy="22" rx="43" ry="14" fill="var(--foam)"/>
      <path d="M-41 21Q-36 3-16 9Q-2-2 24 10Q42 13 39 24Q5 40-41 21Z" fill="#fdd797" stroke="#94603a" stroke-width="2.4"/>
      <path d="M-34 17Q-26 7-10 7Q0 1 18 9L30 17Q8 25-34 17Z" fill="#95c868"/>
      ${use('pine',15,15,.81)}${use('pine',-10,14)}
      <path d="M-22 22h7m15 4h3m10-5h11" stroke="#fff5c6" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g id="sea-r" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cy="13" rx="36" ry="9" fill="var(--foam)"/>
      <g fill="#8ca4a6" stroke="#426576" stroke-width="2">
        <path d="M-31 10-25-9-12-14 3-8 11 12Z"/>
        <path d="M0 16 12-1 24 3 32 15Z"/>
      </g>
      <path d="m-25 1 5-9 8-2m24 17 3-3 6 2" fill="none" stroke="#fff3c7" stroke-width="3"/>
      ${use('bird',-8,-19,.74,-10)}${use('bird',16,-29,.48,8)}
    </g>
    <g id="sea-b">
      <ellipse cy="18" rx="26" ry="7" fill="var(--foam)"/>
      <g transform="rotate(8)" stroke="#324e60" stroke-linejoin="round" stroke-width="2.4">
        <path d="M-6 7-3-10H3L6 7Z" fill="#fff6d4"/>
        <path d="M0-10v-15"/>
        <path d="M-14 17Q-23 3 0 3T14 17Z" fill="#f25f37"/>
        <path d="M-15 12H15" stroke="#ffefb5" stroke-width="4"/>
        <circle cy="-14" r="5" fill="#ffce62"/>
      </g>
      ${use('foam',4,19,.82)}
    </g>
    <g id="sea-w" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cy="19" rx="38" ry="7" fill="var(--foam)"/>
      <path d="M-37-7Q-40-25-16-10Q-17-27-3-30Q3-11-14-4L7 7C12-16 47-10 40 14Q30 25 5 22Q-12 21-17-4Z" stroke="#27516d" stroke-width="2.6" fill="#5399b7"/>
      <path d="M-11 4Q14 22 38 11Q31 27-1 19Z" fill="#fff7db"/>
      <path d="M24 17Q21 21 11 13Q19 11 23 13" fill="#5dabbc" stroke="#254564" stroke-width="2.3"/>
      <circle cx="29" cy="7" r="2.7" fill="#1e435b"/>
      <path d="M29 11h4" stroke="#ffa08b" stroke-width="3"/>
      <path d="M20-16Q19-27 12-25m12 8q1-15 12-14" stroke="#fffde7" stroke-width="3.2" fill="none"/>
      <circle cx="7" cy="-21" r="2" fill="#fffde7"/>${use('foam',8,23,1.35)}
    </g>
    <g id="sea-f" stroke-linecap="round">
      <g transform="rotate(-25)">
        <path d="M-17-2Q-3-27 23-8Q24 8-15 5Q-22 20-31 11Q-24 2-32-13Q-23-15-17-2Z" fill="#ffbd4d" stroke="#94522f" stroke-width="2.5"/>
        <path d="M-11-5q8-5 13-1m-11 5 5 1" stroke="#feec9a" stroke-width="3" fill="none"/>
        <circle cx="14" cy="-7" r="2.6" fill="#433a3a"/>
        <path d="m3-1-5 12 12-5" fill="#ee8750" stroke="#b25832" stroke-width="2"/>
      </g>
      <path d="M-15 22l3-5m-14 2-2-6M0-22l-4-6m37 18 4-3" stroke="var(--foam)" stroke-width="3"/>
      ${use('foam',-8,26,1.2)}
    </g>
    <g id="sea-p" stroke-linejoin="round">
      <path d="M-40 15-12 7 30 11 39 24 16 33-28 29Z" fill="#9ce5f6" stroke="#3e7e90" stroke-width="2.7"/>
      <path d="M-39 15-12 7 30 11 36 19 13 25-28 22Z" fill="#fffef6"/>
      <g fill="#203b54" stroke="#1c3851" stroke-width="2.4">
        <path d="M-17 8Q-22-33 1-32Q22-32 16 9Q0 23-17 8Z"/>
        <path d="M-16-9Q-23 1-28-10Q-29 4-15 3M15-10Q23-9 25 7L15 1"/>
      </g>
      <ellipse cy="2" rx="12.5" ry="12" fill="#fff9e9"/>
      <path d="M0-18Q-12-28-11-14L-7-6H7Q16-31 0-18" fill="#fff9e9"/>
      <path d="M-6-11 0-15 7-11 0-8Z" fill="#f3a338"/>
      <path d="M-6-15v.2m12-.2v.2" stroke="#143755" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M-15-5Q0 1 16-5M8-4l10 13" stroke="#e55539" fill="none" stroke-width="5"/>
      <ellipse cx="-9" cy="14" rx="7" ry="3" fill="#f2a53d"/><ellipse cx="9" cy="14" rx="7" ry="3" fill="#f2a53d"/>
    </g>
    <g id="sea-c" stroke-linejoin="round" stroke-linecap="round" stroke="#8f4335" stroke-width="2.5">
      <ellipse cy="19" rx="41" ry="11" fill="#ffe3a1" stroke="#b57b44"/>
      <path d="M-11-2-26-7M-15 5-24 8-29 14M-12 9-19 15-20 20M11-2 26-7M15 5 24 8 29 14M12 9 19 15 20 20" fill="none"/>
      <path d="M-26-4Q-45-5-35-24L-29-15-21-25Q-12-7-26-4ZM26-4Q45-5 35-24L29-15 21-25Q12-7 26-4Z" fill="#fa6846"/>
      <ellipse cy="4" rx="19" ry="12.5" fill="#ff8052"/>
      ${[-8,8].map(x => `<circle cx="${x}" cy="-7" r="5.8" fill="#fff8de"/><circle cx="${x}" cy="-7" r="2.6" fill="#224355" stroke="none"/>`).join('')}
      <path d="M-4 5q4 5 8 0" fill="none"/>
    </g>`
}

function helm() {
  return `<g id="sea-helm" stroke="#814430" stroke-width="4.5">
      ${repeat(8, i => `<g transform="rotate(${i*45})">
        <path d="M-5 0V-95Q-12-116 0-118Q12-116 5-95V0Z" fill="#cb7039"/>
        <path d="M-1-109v12" stroke="#ffca79" stroke-linecap="round"/>
      </g>`)}
      <circle r="78" stroke-width="23" fill="none"/><circle r="78" stroke="#d58546" stroke-width="15" fill="none"/>
      <circle r="82" stroke="#ffcd79" stroke-width="4" fill="none"/>
      <circle r="23" fill="#edac53"/><circle r="12" fill="#fff293"/>
    </g>`
}

export function definitions() {
  return `<svg class="sea-drawings" width="0" height="0" aria-hidden="true"><defs>
    ${shipyard()}${shoreline()}${helm()}${daisyPin()}
    <g id="sea-glint" fill="#fff6bf">
      ${use('spark',-5,-2,1.1)}${use('spark',7,-9,.55)}${use('spark',8,8,.4)}
    </g>
    <g id="sea-pier" stroke="#714836" stroke-width="2.4" stroke-linejoin="round">
      <path d="M-51-12H-1V14H-51" fill="#d59157"/>
      <path d="M-51-9H-3" stroke="#ffd994"/>
      <path d="M-39-12V14M-26-12V14M-13-12V14" opacity=".64"/>
      <circle cx="-7" cy="-12" r="5" fill="#ffcc80"/>
      <circle cx="-7" cy="14" r="5" fill="#ffcc80"/>
    </g>
    <path id="sea-bend" d="M0-50V-26Q0 0 26 0H50"/>
    <path id="sea-straight" d="M0-50V50"/>
    <path id="sea-dock" d="M0 0H50"/>
    <path id="sea-end" d="M-50 0H0"/>
    <linearGradient id="sea-sky" x2="0" y2="1">
      <stop stop-color="var(--air)"/><stop offset="1" stop-color="var(--horizon)"/>
    </linearGradient>
    <linearGradient id="sea-swell" x2="0" y2="1">
      <stop stop-color="var(--tide)"/><stop offset="1" stop-color="var(--deep)"/>
    </linearGradient>
  </defs></svg>`
}

// A few broad shallows and pinpricks of reflected light beneath the tiles.
export function shoals() {
  return `<svg viewBox="0 0 400 400" aria-hidden="true">
    <path d="M0 0H400V18Q284 60 207 48T0 90ZM0 245Q132 128 229 184T400 107V160Q317 252 210 214T0 306Z" fill="var(--foam)" opacity=".085"/>
    <path d="M0 347Q52 292 140 342T310 331Q366 291 400 310V400H0Z" fill="var(--sea-ink)" opacity=".08"/>
    <path d="${repeat(35, i => 'M' + (9+139*i%376) + ' ' + (11+93*i%381) + 'h' + (4+i*7%13) + 'm5 0h1')}"
      stroke="var(--foam)" stroke-width="2.3" opacity=".42" stroke-linecap="round"/>
  </svg>`
}

// A narrow panorama. At night the same crew navigates by starlight.
export function bridge() {
  return `<svg class="wheelhouse" viewBox="0 0 600 260" aria-hidden="true">
    <rect width="600" height="144" fill="url(#sea-sky)"/>
    <g class="at-noon">
      <circle cx="91" cy="82" r="49" fill="#fff7c7" opacity=".57"/>
      <circle cx="91" cy="82" r="39" fill="#fff8d4"/>
      <g fill="#fffdf0">${use('cloud',23,95,.77)}${use('cloud',179,101,.85)}${use('cloud',541,73,1.3)}</g>
      ${use('bird',122,40,1,-12)}${use('bird',160,57,.69,9)}
    </g>
    <g class="at-night" fill="#fff2ab">
      <path d="M81 32A33 33 0 1 0 119 73A32 32 0 0 1 81 32"/>
      ${repeat(22, i => use('spark', (23+i*133)%600, 7+i*158%98, i%4 ? .31 : .77))}
    </g>
    <path d="M0 116Q32 110 70 125Q126 76 186 120Q261 89 300 127Q325 111 400 116V146H0Z" fill="var(--ridge)"/>
    <rect y="136" width="600" height="124" fill="url(#sea-swell)"/>
    <path d="${repeat(45, i => 'M'+(i*101%596)+' '+(145+37*i%84)+'h'+(7+19*i%37)+'m7 0h3')}" stroke="var(--foam)" stroke-width="3.2" opacity=".63" stroke-linecap="round"/>
    ${use('beacon',41,119,.65)}
    <g fill="#fffed1">${use('spark',101,149,1)}${use('spark',130,178,.7)}${use('spark',211,150,.6)}</g>
    <path d="M562-8Q509 64 563 178L614 197V-8Z" fill="#fff7d1" stroke="#8b5b38" stroke-width="3"/>
    <path d="M591-5Q547 71 583 183" stroke="#ef774b" stroke-width="22" fill="none"/>
    <path d="M555-6V215" stroke="#66452f" stroke-width="16"/>
    <path d="M554-6V215" stroke="#e2a359" stroke-width="9"/>
    <path d="M179-4Q337 116 557 14" stroke="#774330" stroke-width="3" fill="none"/>
    ${['#f45e4b','#fff1b0','#34949e','#f45e4b','#ffbf48'].map((color, i) =>
      `<path transform="translate(${207+i*41} ${[16,34,46,55,55][i]}) rotate(${[25,18,10,4,-5][i]})" d="M-15-1 1 31 15-1Z" fill="${color}" stroke="#694535" stroke-width="2.2"/>`).join('')}
    ${use('captain',416,129,1.03,-5)}
    <use class="sea-daisy" href="#hat-daisy" transform="translate(360 67) rotate(-20) scale(.32)"/>
    <g class="cabin-guest">${use('mate',204,147,.78,10)}</g>
    <g transform="translate(0 19)">
      <path d="M-5 212Q303 129 606 189V243H-5Z" fill="#d58546" stroke="#794431" stroke-width="5"/>
      <path d="M-5 222Q303 139 606 199" fill="none" stroke="#ffcf86" stroke-width="13"/>
      <path d="M20 228Q230 168 600 213" fill="none" stroke="#8c4c33" stroke-width="4"/>
      <g transform="translate(406 272)"><g class="ship-wheel">${use('helm',0,0,1,22)}</g></g>
      ${use('paw',345,202,1.26,-14)}${use('paw',465,201,1.26,12)}
      <g class="cabin-guest">${use('paw',175,177,.85,-5)}${use('paw',240,169,.85,7)}</g>
    </g>
  </svg>`
}
