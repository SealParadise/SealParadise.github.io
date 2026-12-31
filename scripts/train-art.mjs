// Draw the window and the printed ticket from the same 800 × 480 plates.
// Keep the colours on the shapes so the plates also render outside the page.
import { repeat, use, shipyard } from './vessel.mjs'

export const place = (name, x, y, scale = 1, angle = 0) =>
  `<use href="#rail-${name}" transform="translate(${x} ${y})${angle ? ' rotate(' + angle + ')' : ''}${scale === 1 ? '' : ' scale(' + scale + ')'}"/>`

export function wash(id, ...colours) {
  return `<linearGradient id="rail-${id}" x2="0" y2="1">${colours.map((colour, i) =>
    `<stop offset="${i / (colours.length - 1)}" stop-color="${colour}"/>`).join('')}</linearGradient>`
}

function carriage() {
  return `<g id="rail-car" stroke="#393e4b" stroke-linejoin="round" stroke-width="2.4">
      <path d="M-69-10H69M-56-16H56V-7H-56Z" fill="#343e48"/>
      <g fill="#586077"><circle r="6.5" cx="-37" cy="-6"/><circle r="6.5" cx="37" cy="-6"/></g>
      <rect x="-59" y="-57" width="118" height="46" fill="#e6533d" rx="5"/>
      <path d="M-57-47H57V-23H-57Z" fill="#fff0bf" stroke="none"/>
      <path d="M-57-16H57" fill="none" stroke="#ffbe60"/>
      <path d="M-62-54Q-60-63-50-63H50Q60-63 62-54Z" fill="#3c6270"/>
      <path d="M-55-58h107" stroke="#71909a" stroke-width="2"/>
      <g fill="#326480" stroke-width="1.8">
        ${repeat(5, i => `<rect x="${i * 22 - 52}" y="-44" width="16" height="17" rx="2.5"/>`)}
      </g>
      <path d="M-48-33l6-7m16 7 6-7m16 7 6-7m16 7 6-7m16 7 6-7" stroke="#98d5e2" stroke-width="3" opacity=".8"/>
    </g>
    <g id="rail-local">
      ${place('car', -249, 0)}${place('car', -126, 0)}${place('car', -3, 0)}
      <g stroke="#483c46" stroke-width="2.4">
        <rect x="29" y="-52" width="27" height="37" rx="4" fill="#ec5437"/>
        <path d="M38-52v35" stroke="#a7332a"/>
        <rect x="42" y="-46" width="11" height="15" rx="2" fill="#ffe4a0"/>
        <circle r="4.5" cx="55" cy="-21" fill="#ffedac"/>
        <path d="M-20-64-37-78H9L-8-64Z" fill="none"/>
        <path d="M-40-79H12"/>
      </g>
    </g>`
}

function plants() {
  return `<g id="rail-pine">
      <path d="M-5 0V-59H5V0Z" fill="#685344"/>
      <path d="M0-128-25-80H-15L-34-51H-22L-44-16Q-13-10 0-14Q16-10 44-16L21-51H34L15-80H25Z" fill="#275e60"/>
      <path d="M0-128-25-80-5-84-20-68-34-51-9-55-28-35-44-16-6-27 20-24 0-43 19-39 0-63 13-61 0-85 11-83Z" fill="#428867"/>
      <path d="M0-128-25-80-8-90-19-84M-14-79-34-51-6-70M-21-49-44-16-9-42-24-36Z" fill="#87b963"/>
    </g>
    <g id="rail-leaf">
      <path d="M0 0Q-37-22-30-57Q5-42 0 0" fill="#2d825d"/>
      <path d="M-28-53Q-13-30-6-9" stroke="#8fc354" stroke-width="3" fill="none"/>
      <path d="M-4-9Q-1-39 21-50Q23-16-4-9" fill="#7eb538"/>
    </g>
    <g id="rail-daisy">
      <g fill="#ffffe7">${repeat(8, i => `<ellipse cy="-9" rx="4" ry="9" transform="rotate(${i * 45})"/>`)}</g>
      <circle r="6.8" fill="#efa025"/><circle cy="-1" r="4.9" fill="#ffda4c"/>
    </g>
    <g id="rail-sunflower">
      <g fill="#e48a14">${repeat(13, i => `<path transform="rotate(${Math.round(i * 360 / 13)})" d="M-6-14Q-11-30 0-46Q12-32 6-12Z"/>`)}</g>
      <g fill="#ffcf2e" transform="rotate(14)">${repeat(13, i => `<path transform="rotate(${Math.round(i * 360 / 13)})" d="M-7-14Q-9-36 0-49Q12-36 5-12Z"/>`)}</g>
      <circle r="23" fill="#9c4421"/><circle r="19" fill="#6d381e"/>
      <circle r="15" fill="none" stroke="#cc7928" stroke-width="4" stroke-dasharray="1 6"/>
      <circle r="7" fill="none" stroke="#ac6124" stroke-width="3" stroke-dasharray="1 5"/>
    </g>`
}

function travellers() {
  return `<g id="rail-ticket" stroke-linejoin="round">
      <path d="M-72-34h144v24a10 10 0 0 0 0 20v24H-72V10a10 10 0 0 0 0-20Z" stroke="#804023" fill="#ffe09c" stroke-width="3.6"/>
      <path d="M-69-31H69V-20H-69Z" fill="#ec7252"/>
      <path d="M-34-33v67" stroke="#a56738" stroke-width="2" stroke-dasharray="4 4"/>
      <path d="M-23 0h39m-39 9H2m-25 8H8" stroke="#93532e" stroke-width="4"/>
      ${place('star', 41, 5, .83, 8)}
    </g>
    <g id="rail-star">
      <path d="M0-24 7-8 24-7 11 5 14 22 0 13-15 22-12 4-24-7-7-8Z" stroke="#bd6226" stroke-width="2.4" stroke-linejoin="round" fill="#ffbe36"/>
      <path d="M0-20-6-6-18-5-8 2-10 14 0 6 9 11 6 2 15-4 5-5Z" fill="#ffe679"/>
      <path d="M0-13-4-3-10-2" stroke="#fffbd8" stroke-width="3" stroke-linecap="round" fill="none"/>
    </g>
    <g id="rail-chief">
      ${use('captain')}
      <g transform="translate(-11.6 -85.7) rotate(-9)">
        <circle r="16" fill="#204863" stroke="#eeb752" stroke-width="3"/>
        ${place('star', 0, -1, .47)}
      </g>
      ${place('ticket', 2, 83, .87, -6)}
      ${use('paw', -56, 81, 1, 22)}${use('paw', 57, 76, 1, -35)}
    </g>
    <g id="rail-white">
      <use href="#sea-coat" fill="url(#sea-fur)"/>
      ${use('face')}${use('eye', -36, 1)}${use('eye', 36, 1)}
      <path d="M-80 57Q-20 76 77 50L82 74Q29 102-83 82Z" stroke="#9c3c3b" stroke-width="3" fill="#ee5e40"/>
      <path d="M-72 70Q0 87 75 62" stroke="#ffd187" stroke-dasharray="10 6" stroke-width="4" fill="none"/>
    </g>`
}

export function plates() {
  return `${shipyard()}${carriage()}${plants()}${travellers()}
    <radialGradient id="rail-halo"><stop stop-color="#fff5ba" stop-opacity=".82"/><stop offset="1" stop-color="#ffe282" stop-opacity="0"/></radialGradient>
    <g id="rail-cloud">
      <use href="#sea-cloud" fill="#fffbe5"/>
      <path d="M-86-1Q-73-12-48-10-37-22-7-18 28-35 46-17L57-19Q78-22 87-1Z" fill="currentColor" opacity=".45"/>
      <path d="M-104 2H77m-141 8h46m15 0h11" stroke="#fffbe5" stroke-width="4" fill="none"/>
    </g>
    <g id="rail-yacht" stroke="#29505f" stroke-width="2.5">
      <path d="M-41 0H46L31 15H-31Z" fill="#da5438"/>
      <path d="M-4 0V-66" fill="none"/>
      <path d="M-10-57Q-32-26-36-7H-10ZM2-7V-50L36-7Z" fill="#fffbe2"/>
      <path d="M-3-65l22 5-22 6Z" fill="#ff7643"/>
      <path d="M-45 14q9 6 18 0t18 0t18 0t18 0t18 0m-62 10h22" stroke="#fffcd9" fill="none" stroke-width="4"/>
    </g>
    <g id="rail-waves" fill="none" stroke="#fffce5" stroke-width="3.2">
      <path d="M11 8h37m9 0h6m21-6h36m29 12h10m10 0h54M4 25h10m12 0h46m53-2h11m-52 9h31m42-3h14m9-1h12m-147 8h7"/>
    </g>
    <g id="rail-birds">${use('bird')}${use('bird', 51, 13, .7, -12)}${use('bird', -61, 22, .66, 12)}</g>
  `
}
