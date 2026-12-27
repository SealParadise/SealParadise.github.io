import { site, esc } from './content.mjs'

// All the flowers and the butterfly share the seal's coordinate system.
// The tip of the nose is (0, 0), with the eyes tilted up toward the right.
function daisy() {
  const petals = Array.from({ length: 13 }, (_, i) =>
    `<use href="#ray" transform="rotate(${Math.round(i * 360 / 13)}) scale(1 ${[1, .9, .98, .94][i % 4]})"/>`)
  return `<g id="ray">
          <path d="M-2 -6C-5 -11 -11 -29 -4 -34Q1 -37 5 -33C11 -27 5 -12 2 -6Z" fill="url(#silk)" stroke="#d5c5ae" stroke-width=".65"/>
          <path d="M0 -9Q-3 -19 -1 -28Q-1 -20 1 -16L3 -25L2 -10Z" fill="#e5cfac" opacity=".46"/>
        </g>
        <g id="daisy">
          ${petals.join('')}
          <circle r="11.5" fill="url(#honey)"/>
          <path d="M-8 -2L-7 -3M-4 -7H-3M0 -4V-5M-5 1H-4M4 -7L5 -6M6 -2L7 0M1 3H2" stroke="#fff09a" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M-8 4L-7 5M-3 7L0 8M5 6L7 4" stroke="#ce621d" stroke-width="2" stroke-linecap="round"/>
        </g>`
}

export function meadow() {
  return `<div class="meadow" data-daisies="${esc(JSON.stringify(site.daisies))}" hidden>
    <div class="meadow-plane">
      <button type="button" class="pat" aria-label="摸摸小海豹的头">
        <svg viewBox="-155 -180 310 260" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="silk" x2="0" y2="1">
              <stop stop-color="#fff"/><stop offset=".56" stop-color="#fffdf2"/><stop offset="1" stop-color="#ffdfa1"/>
            </linearGradient>
            <radialGradient id="honey" cx=".38" cy=".28" r=".73">
              <stop stop-color="#ffe153"/><stop offset=".67" stop-color="#ffb518"/><stop offset="1" stop-color="#e97719"/>
            </radialGradient>
            <linearGradient id="saffron" x2=".3" y2="1">
              <stop stop-color="#ffea76"/><stop offset=".6" stop-color="#ffb62b"/><stop offset="1" stop-color="#f36e27"/>
            </linearGradient>
            <radialGradient id="rouge"><stop stop-color="#ff806b"/><stop offset="1" stop-color="#fd8769" stop-opacity="0"/></radialGradient>
            ${daisy()}
            <g id="sprig">
              <path d="M0 0Q10 -28 47 -36Q26 -34 7 -16M15 -23Q1 -38 10 -54Q27 -40 15 -23" fill="#55864b"/>
              <path d="M2 -7Q-4 -17 -16 -20Q-15 -3 2 -7M22 -27Q36 -45 64 -40Q51 -20 22 -27" fill="#92b63c"/>
              <path d="M0 0Q9 -26 53 -37M16 -25L10 -46" stroke="#d1d962" stroke-width="2"/>
            </g>
            <g id="floret">
              <path d="M0 -5C-18 -29 16 -30 5 -6C22 -29 32 6 7 1C35 5 8 31 3 7C2 35 -26 15 -5 4C-31 15 -26 -17 -3 -5Z" fill="currentColor" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>
              <circle r="5.5" fill="#fff5cb"/><circle r="3.7" fill="#ffb62b"/>
            </g>
            <g id="wing">
              <path d="M0 0C-13 -47 -48 -59 -47 -37C-48 -21 -40 -14 -30 -11C-49 -4 -30 24 -14 11Q-5 6 0 0Z" fill="url(#saffron)" stroke="#984522" stroke-width="2.7"/>
              <path d="M-46 -32Q-46 -46 -33 -43C-22 -43 -11 -29 -7 -15Q-24 -53 -42 -49Q-52 -47 -46 -32M-42 -21Q-39 -15 -32 -13L-6 -5Q-32 -7 -42 -21M-32 6Q-26 15 -13 7L-4 3Q-25 22 -32 6" fill="#97401b"/>
              <path d="M-39 -38L-38 -36M-31 -35L-30 -34M-34 -25L-32 -24M-29 3H-27" stroke="#fffbc1" stroke-width="5" stroke-linecap="round"/>
            </g>
          </defs>
          <g transform="rotate(-22)">
            <g class="cheeks">
              <ellipse cx="-107" cy="-5" rx="43" ry="24" fill="url(#rouge)"/>
              <ellipse cx="88" cy="-4" rx="41" ry="23" fill="url(#rouge)"/>
              <path d="M-119 -7L-123 -1M-108 -7L-112 -1M80 -6L76 0M91 -6L87 0" stroke="#ff806b" stroke-width="3.5" stroke-linecap="round"/>
            </g>
            <g class="wreath">
              <g class="bloom">
                <use href="#sprig" transform="translate(-116 -73) rotate(-108) scale(.89)"/>
                <use href="#sprig" transform="translate(-119 -86) rotate(-23) scale(.77)"/>
                <use href="#floret" transform="translate(-146 -61) scale(.77)" color="#649fe9"/>
                <use href="#daisy" transform="translate(-112 -88) rotate(7)"/>
              </g>
              <g class="bloom">
                <use href="#sprig" transform="translate(68 -96) rotate(18)"/>
                <use href="#sprig" transform="translate(94 -76) rotate(94) scale(.82)"/>
                <use href="#floret" transform="translate(108 -66) scale(.86)" color="#ff856c"/>
                <use href="#floret" transform="translate(120 -88) scale(.5)" color="#f9b036"/>
                <use href="#daisy" transform="translate(73 -97) rotate(-10) scale(.94)"/>
              </g>
              <g class="bloom">
                <use href="#sprig" transform="translate(-24 -120) scale(-1 1) rotate(-14)"/>
                <use href="#sprig" transform="translate(-8 -120) rotate(12)"/>
                <use href="#floret" transform="translate(-82 -129) scale(.7)" color="#ffb321"/>
                <use href="#floret" transform="translate(-68 -109) scale(1.07)" color="#fa796b"/>
                <use href="#floret" transform="translate(29 -119) scale(1.02)" color="#5897e8"/>
                <use href="#floret" transform="translate(18 -95) scale(.55)" color="#86c9f5"/>
                <use href="#daisy" transform="translate(-21 -130) scale(1.23)"/>
              </g>
            </g>
            <g transform="translate(145 -41) rotate(51)">
              <g class="visitor">
                <path d="M0 -8Q-4 -25 -12 -27M1 -8Q6 -25 15 -25" stroke="#733f28" stroke-width="2.4" stroke-linecap="round"/>
                <g class="wings"><use href="#wing"/><use href="#wing" transform="scale(-1 1)"/></g>
                <path d="M0 -13V10" stroke="#673323" stroke-width="6" stroke-linecap="round"/>
                <circle cy="-12" r="4.2" fill="#63301f"/>
              </g>
            </g>
          </g>
        </svg>
      </button>
    </div>
  </div>`
}
