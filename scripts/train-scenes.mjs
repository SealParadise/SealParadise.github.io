import { repeat, use } from './vessel.mjs'
import { place, plates, wash } from './train-art.mjs'

const sky = id => `<path fill="url(#rail-${id}-sky)" d="M0 0H800V480H0Z"/>`

function clouds(tint) {
  return `<g color="${tint}" opacity=".84">
    ${place('cloud', 23, 112, 1.42)}${place('cloud', 231, 136, .43)}
    ${place('cloud', 596, 90, 1.13)}${place('cloud', 755, 86, 1.57)}
    ${place('cloud', 438, 63, .54)}
  </g>`
}

function sea(id, y) {
  return `<path fill="url(#rail-${id}-sea)" d="M0 ${y}H800V480H0Z"/>
    <path stroke="#fff8c4" stroke-width="3" d="M0 ${y}H800"/>
    <g opacity=".77">${repeat(10, i => place('waves', i * 217 % 788 - 42, y + 12 + (i * 47 % 153), .63 + (i % 4) * .13))}</g>`
}

function sun(x, y, r) {
  return `<circle cx="${x}" cy="${y}" r="${r * 2.7}" fill="url(#rail-halo)"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="#fff6c4"/>`
}

function shine(x, y) {
  return `<g transform="translate(${x} ${y})" fill="none" stroke="#fff6b9">
    <path stroke-width="7" d="M-50 5h94m-77 7H8m11 0h33m-73 8h47m-65 4h9m18 6h51m-82 8h55m-3 11h11m-65 12h70m0-3h28m-62 17h25m-34 9h19m-49 14h41m27 4h15m-61 10h37m-16 13H1m-65 23h75"/>
    <path stroke-width="3" d="M-85 7h44m86 4h21m-114 6h22m61 11h15m-105 5h12m13-8H8m-6 17h51m-68 9H2m-72 59h24m67-34h11m-26 37h36m-77 21h85"/>
  </g>`
}

function flowerBank() {
  return `<path d="M0 392Q99 388 179 444T392 454Q493 430 592 455T800 413V480H0Z" fill="#88af54"/>
    <path d="M0 408Q155 457 291 469L477 450Q646 491 800 428V480H0Z" fill="#4a945e"/>
    ${repeat(11, i => place('leaf', 50 * i - 3, 448 + i % 9 * 8, .9 + i % 4 * .23, i * 37 % 94 - 35))}
    ${repeat(8, i => place('daisy', i * 52 + 11, 397 + i * 13 - (i % 2) * 20, .7 + i % 3 * .29, i * 37))}
    ${place('daisy', 456, 425, 1.3)}${place('daisy', 412, 449, .76, -12)}`
}

function venus() {
  return `${wash('venus-sky', '#5285c0', '#f4acac', '#ffdf9a')}${wash('venus-sea', '#66bbcf', '#3b89ad')}
    ${sky('venus')}${clouds('#ffac9e')}${sun(340, 177, 51)}
    <circle cx="181" cy="61" r="58" fill="url(#rail-halo)"/>
    <g fill="#fffac4">${use('spark', 181, 61, 2.3)}${use('spark', 213, 70, .8)}${use('spark', 155, 36, .6)}</g>
    <path d="M0 162Q65 137 127 171T248 184Q310 189 359 196C450 192 478 137 537 149S613 155 688 112L800 129V210H0Z" fill="#a893a7"/>
    <path d="M0 185Q73 150 145 176T222 208H0ZM432 206Q494 163 550 181T691 143L800 131V210Z" fill="#607e98"/>
    ${sea('venus', 204)}${shine(340, 204)}${place('birds', 459, 115, .79, -10)}
    <g transform="rotate(-6 280 310)">
      ${repeat(5, i => `<g transform="translate(${i * 135 - 36} 312)">
        <path d="M0 0H135V167H121V108a53 53 0 0 0-106 0v59H0Z" fill="#80566a"/>
        <path d="M0 0H135V167H121V89a53 53 0 0 0-106 0v78H0Z" fill="#d08b6a"/>
        <path d="M6 134V87a62 62 0 0 1 124 0v47" fill="none" stroke="#f5c18a" stroke-width="9"/>
        <path d="M13 142V90a55 55 0 0 1 110 0v50" fill="none" stroke="#925750" stroke-width="4"/>
        <path d="M1 23h18m18-9h24m35 5h18" fill="none" stroke="#f6c791" stroke-width="4"/>
      </g>`)}
      <path d="M-48 308H600" stroke="#334457" stroke-width="13"/>
      <path d="M-48 305H600" stroke="#ffd596" stroke-width="5"/>
      ${place('local', 344, 302, .9)}
      <path d="M-60 231H544m-468 72V213m-17 18 17-12 8 12m389 72V210m-15 21 14-10" stroke="#424654" fill="none" stroke-width="3"/>
    </g>
    <path d="M406 415Q475 331 523 307T704 245L800 211V480H377Z" fill="#478279"/>
    ${place('pine', 769, 301, 1.38)}${place('pine', 485, 365, .86)}${place('pine', 438, 386, .58)}
    <path fill="#386c65" d="M400 448Q438 326 556 324L800 263V480H400Z"/>
    ${place('chief', 623, 277, 1.43, -7)}
    ${flowerBank()}${place('leaf', 789, 480, 1.83)}${place('daisy', 753, 442, 1.4)}
  `
}

function echo() {
  return `${wash('echo-sky', '#43a9de', '#b4eaf4', '#fff3b5')}${wash('echo-sea', '#32bdbd', '#187a9c')}
    ${sky('echo')}${clouds('#8dcfe6')}${sun(382, 78, 39)}
    <g color="#ffd686">${place('cloud', 451, 109, .9)}</g>
    <path d="M0 201Q66 182 141 210Q183 154 271 197T420 197Q462 160 567 190T731 143L800 197V256H0Z" fill="#73aec6"/>
    <path d="M0 208Q84 160 151 218Q212 213 249 243H0ZM466 245Q541 195 595 222Q714 141 800 174V244Z" fill="#3e947e"/>
    ${sea('echo', 239)}
    <g transform="translate(-45 12)" stroke="#913f34" stroke-linejoin="round">
      <path d="M0 232H735" stroke-width="21"/>
      <path d="M0 230H735" stroke-width="14" stroke="#f4673d"/>
      ${repeat(2, i => `<g transform="translate(${i * 348 + 32} 7)">
          <path d="M-12 234h24v91H-12Z" fill="#d3bb94" stroke-width="3"/>
          <path d="M-10 239H10V291H-10Z" fill="#a6755e" stroke="none"/>
          <path d="M0 220 44 156 89 220 132 126 175 220 219 126 263 220 304 156 348 220M44 156Q174 87 304 156M0 212C68 77 285 77 348 212" fill="none" stroke-width="7"/>
          <path d="M0 220 44 156 89 220 132 126 175 220 219 126 263 220 304 156 348 220M44 156Q174 87 304 156M0 210C68 75 285 75 348 210" stroke-width="4" fill="none" stroke="#ff774a"/>
        </g>`)}
      <path d="M0 223H751" stroke="#ffd596" stroke-width="4"/>
    </g>
    ${place('birds', 256, 52, .87, 9)}${place('yacht', 240, 347, .93, 6)}
    <path d="M-15 411h141l19-8m-16 18h37m132-79q10 6 18 0t18 0t18 0" stroke="#fff6d9" stroke-width="4.5" fill="none"/>
    <path d="M0 269Q79 261 123 308L171 386 116 410H0ZM800 174 621 349 419 433 363 480H800Z" fill="#316579"/>
    <path d="M0 241Q73 248 128 298L111 327 0 350ZM800 134Q702 177 698 251L800 327Z" fill="#57a255"/>
    ${use('mate', 65, 263, .74, 8)}
    <path d="M107 302l67-106" stroke="#623e2a" stroke-width="5"/>
    <path d="M174 198l44 49-63-17Z" fill="#ff6432" stroke="#912e2d" stroke-width="3"/>
    ${use('paw', 112, 294, .68)}
    <path d="M0 313Q88 329 125 299L136 317 112 335 83 332 8 352H0Z" fill="#8bb84f"/>
    <path d="M0 340 43 332 64 346 74 371 56 392 0 403ZM75 340 118 332 154 377 116 396 91 382Z" fill="#56787c"/>
    ${place('daisy', 27, 313, .59)}${place('daisy', 42, 322, .37)}
    ${place('white', 626, 306, 1.52, -9)}
    <g transform="translate(566 355) rotate(14)" stroke-width="4" stroke="#79513d">
      <path d="M0-14-132-47V47L1 15Q12 0 0-14Z" fill="#ffedb9"/>
      <path d="M0 7-120 23-132 45 0 14Z" fill="#efb464" stroke="none"/>
      <ellipse cx="-132" rx="19" ry="47" fill="#ec9250"/>
      <ellipse cx="-135" rx="11" ry="37" fill="#9a522c" stroke="none"/>
      <path d="M-174-16l-19-14m17 27-28-3m28 17-21 12" stroke="#fff6ac" stroke-width="8"/>
    </g>
    ${use('paw', 495, 363, 1.46, 30)}${use('paw', 683, 404, 1.4, -14)}
    <path d="M0 433Q108 401 220 452T453 435Q615 398 800 412V480H0Z" fill="#95b84c"/>
    ${repeat(15, i => place('leaf', i * 61, 482 + i * 29 % 30, 1.5 + i % 3 * .17, i % 5 * 20 - 37))}
    ${repeat(10, i => place('daisy', i * 83 + 33, 447 + i * 17 % 41, .6 + i % 4 * .24))}
  `
}

function woods() {
  return `${wash('woods-sky', '#59c3c3', '#e2f7cc', '#ffe990')}${sky('woods')}${sun(350, 123, 69)}
    ${clouds('#ffeba4')}
    <path d="M0 120Q73 50 259 163L400 234 500 182Q663 93 800 103V377H0Z" fill="#6eb4a0"/>
    <path d="M0 208Q212 157 336 244Q540 102 800 174V344H0Z" fill="#4f9e86"/>
    ${repeat(15, i => place('pine', i * 61 - 40, 280 + i % 2 * 20, .7 + i % 5 * .145))}
    <path d="M0 226Q209 278 380 267T800 249V480H0Z" fill="#a7c951"/>
    <path d="M0 240Q179 289 285 304Q165 283 103 311Q47 303 0 302ZM416 289Q551 260 800 275V373Q677 326 516 300Z" fill="#76aa4a"/>
    <path d="M-18 313C151 263 285 394 397 338Q540 270 702 292Q573 293 492 356Q412 419 548 480H161Q409 360 237 331Q97 303-18 331Z" fill="#ffe598"/>
    <path d="M225 480Q256 450 362 418L300 468Q449 455 456 480ZM3 310Q210 287 302 346Q147 292 3 325" fill="#e7b268"/>
    <g opacity=".23" fill="#fffac1">
      <path d="M365 0H573L228 370 70 399ZM614 0H711L390 320 331 331Z"/>
    </g>
    ${place('pine', 12, 328, 2.2, 5)}${place('pine', 754, 306, 2.25, -6)}${place('pine', 659, 319, 1.47)}
    <g transform="translate(165 145) rotate(6)" stroke="#734937" stroke-width="4.5">
      <path d="M-11-71H11V204H-11Z" fill="#aa6539"/>
      <path d="M-83-51H107L135-23 107 5H-83ZM-99 20H75V75H-99L-127 48Z" fill="#ffcb71"/>
      <path d="M-81-1H104L123-20M-115 51l20 18H70" stroke="#d99046" fill="none"/>
      <path d="M33-24H83l-13-13m13 13L70-11M-49 47H-85l13-14m-13 14 13 14" fill="none" stroke-width="7"/>
      ${place('star', -44, -25, .8)}
      <path d="M8 57Q22 39 35 57T62 57M8 44Q22 26 35 44T62 44" stroke="#2b8788" stroke-width="4" fill="none"/>
      <circle r="3.5" cy="-32"/><circle r="3.5" cy="54"/>
    </g>
    <g transform="translate(325 325) rotate(-6)" stroke-linecap="round" stroke="#2c4852" stroke-width="4">
      <rect x="-70" y="-4" width="56" height="75" rx="15" fill="#ed7449"/>
      <rect x="-74" y="-12" width="42" height="30" rx="12" fill="#ffbe62"/>
      <path d="M-19 57l-9 26m43-25 4 23" stroke-width="16"/>
      <path d="M-36 82h21m29 3h20" stroke-width="17"/>
      <rect x="-46" y="-10" width="87" height="80" rx="23" fill="#f5c86a"/>
      <rect x="-35" y="5" width="63" height="43" rx="13" fill="#ffc34c"/>
      <path d="M-42 9Q-78 36-48 50M44 10Q78 22 84-33" stroke-width="13" fill="none"/>
      <path d="M45 11Q78 22 84-33" stroke="#7e9ca3" stroke-width="5" fill="none"/>
      <circle cx="85" cy="-36" r="14" fill="#ffac42"/>
      <path d="M0-76V-124"/>
      <circle r="10.5" cy="-124" fill="#ff6f47"/>
      <rect x="-76" y="-70" width="149" height="45" fill="#f89640" rx="11"/>
      <rect x="-61" y="-95" width="124" height="94" fill="#ffcd5c" rx="31"/>
      <rect x="-46" y="-76" width="100" height="57" fill="#315564" rx="23"/>
      <path stroke="#b5fff3" stroke-width="8" d="M-15-55v8m45-8v8"/>
      <path d="M-2-39q10 10 18 0" stroke="#fffcdd" fill="none"/>
      <path d="M-41-72q8-13 25-12" stroke="#fff2ac" fill="none"/>
      ${place('star', -1, 26, .52)}
    </g>
    ${use('mate', 621, 295, 1.57, 10)}
    ${use('paw', 525, 392, 1.56, 34)}${use('paw', 690, 419, 1.52, -4)}
    <g fill="#fff8b9">${use('spark', 449, 192)}${use('spark', 306, 114, 1.66)}${use('spark', 281, 130, .77)}${use('spark', 66, 206, 1.9)}</g>
    ${flowerBank()}
    ${repeat(5, i => place('leaf', 493 + i * 76, 488, 1.12 + i % 3 * .45, i * 9 - 10))}
    ${place('daisy', 584, 453, .76)}${place('daisy', 731, 400, 1.34)}
  `
}

function penguin(x, y, scale, angle, hue) {
  return `<g transform="translate(${x} ${y}) scale(${scale}) rotate(${angle})" stroke-width="3.6" stroke="#203052">
    <path d="M-47-10Q-57 13-6-1Q-1-30-47-10ZM48-10Q59 13 7-1Q6-30 48-10Z" fill="#ffae35"/>
    <path d="M-39-113Q-36-166 0-165Q37-165 41-109C79-72 67-15 50-37Q37-6 2-9T-48-38C-61-14-83-72-39-113Z" fill="#324261"/>
    <path d="M-29-69Q-26-101-2-96Q29-101 34-69Q51-17 1-16Q-42-17-29-69Z" fill="#fffdf3" stroke="none"/>
    <path d="M-34-123Q-22-147 0-129Q22-146 35-124Q36-93 0-94Q-39-93-34-123Z" fill="#f4fcff" stroke="none"/>
    <path d="M-39-103Q-8-86 40-104L45-91Q3-72-44-91Z" fill="${hue}"/>
    <path d="M-16-122v2m33-2v2" stroke-width="9"/>
    <path d="M-12-113Q-3-121 12-114L1-103Z" fill="#ffbf40" stroke-width="2.4"/>
    <path d="M-25-151q9-12 29-6" stroke="#718099" fill="none" stroke-width="4.8"/>
  </g>`
}

function ice() {
  return `${wash('ice-sky', '#4384c5', '#9ee2f3', '#f6ffff')}${wash('ice-sea', '#53cbcf', '#267acd')}
    ${sky('ice')}${clouds('#aad4f9')}${sun(371, 82, 46)}
    <path fill="#669fcc" d="M0 218 63 139 108 161 186 43 278 159 298 140 395 205 485 94 571 164 720 52 800 122V256H0Z"/>
    <path fill="#f5fdff" d="M60 141 109 160 186 43 278 159 299 140 361 188 296 168 271 188 197 109 186 144 162 112 96 177ZM434 156 485 94 570 163 720 52 800 122V160L731 91 699 143 691 119 567 196 485 133 476 150 472 137Z"/>
    <path fill="#4074a4" d="M0 183 85 217 126 196 184 148 204 199 220 148 332 219 456 147 475 213 507 172 606 183 725 100 800 168V270H0Z"/>
    <path fill="#8adfea" d="M0 187 84 223 108 210 130 244 250 226 310 235 340 214 362 237 463 192 492 222 534 210 562 226 704 189 800 218V285H0Z"/>
    ${sea('ice', 262)}
    <path fill="#f3fcff" d="M0 296 81 296 100 289 148 302 104 309 0 307M325 292 366 271 464 267 509 298 455 304Z"/>
    <path fill="#91e5ef" d="M0 358 259 330 294 410 421 390 621 430 800 353V480H0Z"/>
    <path fill="#f3fdff" d="M0 342 94 350 171 334 277 326 376 364 808 346V480H64L0 463Z"/>
    ${repeat(3, i => `<ellipse cx="${i * 112 + 55}" cy="${365 + i * 22}" rx="${38 + i * 12}" ry="${5 + i * 2}" fill="#b2d7f4"/>`)}
    <ellipse cx="603" cy="452" rx="139" ry="17" fill="#b2d7f4"/>
    ${penguin(56, 365, .74, -7, '#eb6840')}${penguin(157, 388, .96, -5, '#f6bc40')}
    ${penguin(289, 405, 1.18, 7, '#33b5ab')}
    <g transform="translate(607 306) rotate(4) scale(1.28)">
      <path d="M-84 90Q-118 134-20 117Q-10 74-84 90M84 90Q118 134 20 117Q10 74 84 90" fill="#ffaf47" stroke="#b4612e" stroke-width="4"/>
      <path d="M-83-62Q-65-114-4-110Q74-117 91-37Q97 5 109 21Q156 81 100 61Q86 121-2 108Q-101 120-110 65Q-153 81-106 17Z" fill="#304361" stroke="#212f4c" stroke-width="4.5"/>
      <ellipse rx="54" ry="26" cy="80" fill="#eaf6fb"/>
      <ellipse rx="82" ry="68" cy="-4" fill="url(#sea-fur)" stroke="#132940" stroke-width="4.5"/>
      ${use('face')}${use('eye', -36, 1)}${use('eye', 36, 1)}
      <path d="M-47-77v2m88-2v2" stroke="#fffafa" stroke-width="11"/>
      <path d="M-47-77v1m88-1v1" stroke="#18263c" stroke-width="5"/>
      <path d="M-27-74Q-9-87 25-76L4-50Z" fill="#ffc044" stroke="#8b4923" stroke-width="3"/>
      <path d="M-94 38Q0 75 92 42L98 57Q0 100-96 56Z" fill="#ef6d43" stroke="#19334a" stroke-width="3.5"/>
      ${use('paw', -66, 44, .93, -18)}${use('paw', 63, 47, .94, 23)}
    </g>
    ${repeat(16, i => `<circle cx="${(i * 131 + 46) % 800}" cy="${i * 203 % 285}" r="${2.2 + i % 4}" fill="white" opacity=".8"/>`)}
    <g fill="#fffcd4">${use('spark', 431, 244, 1.6)}${use('spark', 392, 208)}${use('spark', 720, 162, 1.76)}</g>
    <path d="M0 404Q74 464 316 465T800 451V480H0Z" fill="#c4eafd"/>
  `
}

function valley() {
  return `${wash('valley-sky', '#75cbe3', '#ffde93', '#ffa061')}${sky('valley')}${clouds('#ffcf81')}
    ${sun(519, 110, 52)}${place('birds', 322, 81, .91, -9)}
    <path d="M0 178Q150 60 323 166T628 154Q724 108 800 100V264H0Z" fill="#9f9875"/>
    <path d="M0 190Q200 177 338 202T542 189L800 137V268H0Z" fill="#738858"/>
    <path d="M0 213Q180 228 413 198T800 165V480H0Z" fill="#afbd46"/>
    <path d="M0 214 516 185Q283 219 0 248ZM709 177 411 226 768 205 0 316V296Z" fill="#f6d459"/>
    <path d="M0 206C143 220 208 267 357 279Q262 224 800 215V392H0Z" fill="#68a151"/>
    <path d="M150 203C289 215 464 255 556 232Q177 297 507 330L270 453 77 375C108 254 353 240 150 203" fill="#f4c463"/>
    ${place('pine', 18, 227, 1.17)}${place('pine', 72, 228, 1.48)}
    ${place('pine', 275, 252, .81)}${place('pine', 451, 217, .77)}
    <g stroke="#653b2b" stroke-width="3.2">
      <path d="M302 252V195L334 158H413L446 196V252Z" fill="#fff4cd"/>
      <path d="M387 249V196L420 160 446 196V249Z" fill="#ffcd77"/>
      <path d="M288 199 330 149H418L380 199ZM380 199 417 149 457 199H444L417 166 392 199Z" fill="#bc452d"/>
      <path d="M334 159h62M323 173h33m-39 13h34" stroke="#fa7640"/>
      <path d="M323 252v-29q17-14 32 0v29m40-20v-21h28v21Z" fill="#598692"/>
      <path d="M116 236l24-132h62l23 132Z" fill="#fffad6"/>
      <path d="M186 113 216 230H180Z" fill="#edc278" stroke="none"/>
      <path d="M115 109Q169 15 227 109Z" fill="#d85934"/>
      <path d="M147 231v-37q22-16 40 0v37Z" fill="#a16149"/>
      <g transform="translate(170 115) rotate(24)">
        ${repeat(4, i => `<path d="M0 0V-111H26V-46H0M0-63H26M0-79H26M0-95H26" transform="rotate(${90 * i})" fill="#fceac5"/>`)}
        <circle r="13" fill="#f8ae36"/><circle r="5" fill="#804e33"/>
      </g>
    </g>
    <path d="M0 247Q198 208 442 257Q229 246 0 303ZM212 345Q361 233 800 238V480H0Z" fill="#8fb034"/>
    ${repeat(24, i => place('sunflower', 42 * i % 800, 248 + i * 41 % 54, .27 + (i % 4) * .07, i * 19))}
    ${place('white', 606, 288, 1.42, 8)}
    <g transform="translate(609 188) rotate(12)" stroke="#8d4b2b" stroke-width="5">
      <path d="M-108 0C-120-118 89-150 103-4Z" fill="#ffd45e"/>
      <path d="M-96-28Q-35-56 94-46M-87-48Q-29-72 78-62M-60-72Q-22-85 42-80" fill="none" stroke="#e3a23e" stroke-dasharray="19 8"/>
      <path d="M-105-22Q-6-49 102-33L109-7-107 11Z" fill="#dc4e32"/>
      <path d="M-175 59Q-39-12 159 10Q156-49 6-30Q-166-18-175 59Z" fill="#ffe384"/>
      <path d="M-150 35Q-35-20 139-4" stroke="#d68a31" fill="none" stroke-dasharray="20 9"/>
      <g stroke="none">${place('daisy', 99, -37, 1.9)}</g>
    </g>
    <path d="M0 275Q277 285 434 386Q613 468 800 297V480H0Z" fill="#488645"/>
    ${repeat(17, i => place('leaf', i * 53, 459 + i % 4 * 17, 2 + i % 3 * .6, i % 5 * 17 - 60))}
    ${repeat(8, i => place('sunflower', 64 * i - 10, 310 + i * 9 + i % 3 * 22, .52 + i % 3 * .18, i * 9))}
    ${repeat(7, i => place('sunflower', 108 * i - 12, 435 + i * 21 % 57, 1.03 + i % 3 * .25, i * 44))}
    ${place('sunflower', 748, 402, 1.47, 3)}
  `
}

// The daisy on the right of the sunrise photo is on the left at sunset.
function photograph(west) {
  const side = west ? 1 : -1
  return `<g transform="translate(${west ? 629 : 451} 385) rotate(${side * 15})">
    <rect x="-87" y="-71" width="174" height="150" fill="#fffeef" stroke="#80564c" stroke-width="4"/>
    <rect x="-76" y="-59" width="152" height="108" fill="${west ? '#ffb367' : '#74d3e1'}"/>
    <circle cx="${side * 50}" cy="-38" r="11" fill="#fff5b7"/>
    <path d="M-76-1H76V49H-76Z" fill="${west ? '#cd7765' : '#378da6'}"/>
    ${use('mate', side * 48, -5, .29, -side * 6)}
    ${place('white', -side * 48, -5, .29)}
    ${place(west ? 'chief' : 'white', 0, -10, .33)}
    ${place('daisy', -side * 56, -25, .61)}
    ${west ? `<path d="M-76 15Q-56 9-33 15T15 15T76 15V49H-76Z" fill="#ac6470"/>
      <path d="M-55 25h27m10 11h19m11-13h46m-38 13h13" stroke="#ffd09a" stroke-width="4"/>`
      : `<path d="M-76 30-66 16-15 11 32 13 67 16 76 30V49H-76Z" fill="#4c6475"/>
      <path d="M-64 23-22 18-46 33ZM8 20 50 22 23 28Z" fill="#8099a3"/>`}
    ${use('paw', side * 79, 24, 1.37, -side * 14)}
  </g>`
}

function cape() {
  return `${wash('cape-sky', '#585da4', '#f28881', '#ffc461')}${wash('cape-sea', '#f58854', '#6b6093', '#2d4b72')}
    ${sky('cape')}${clouds('#ff8052')}${sun(335, 162, 72)}
    <path d="M0 178Q45 108 190 164T461 196Q671 103 800 145V225H0Z" fill="#b86e7a" opacity=".8"/>
    <path d="M0 161Q100 109 169 158L196 160 219 185 297 210 0 223ZM409 212Q475 182 492 190L567 171 599 179 740 100 800 126V235Z" fill="#634e77"/>
    ${sea('cape', 210)}${shine(335, 210)}
    <path d="M0 195 140 174 253 240H0Z" fill="#714a59"/>
    ${use('beacon', 109, 144, 2.38)}
    <path d="M137 81 463 25 454 122 136 94Z" fill="#ffe891" opacity=".45"/>
    <circle cx="111" cy="84" r="74" fill="url(#rail-halo)"/>
    ${place('birds', 516, 81, .8, 4)}${use('boat', 219, 327, .94, -5)}
    <path d="M0 433Q215 388 425 419L800 381V480H0Z" fill="#59334b"/>
    <g transform="translate(739 235)" stroke="#712d26" stroke-width="4.6">
      <path d="M-67-47H67V202H-67Z" fill="#d94535"/>
      <path d="M-77-40Q-60-143 75-79L80-43ZM-78-39H78V-21H-78Z" fill="#fc6944"/>
      <path d="M-65-13H67" stroke="#a92e32"/>
      <rect x="-46" y="-6" width="95" height="15" rx="3" fill="#232841"/>
      ${use('letter', 2, 52, 1.8)}
    </g>
    ${place('white', 541, 246, 1.59, 6)}
    ${photograph(false)}${photograph(true)}
    <path d="M-20 445 336 459 850 445V480H-20Z" fill="#ac5a3a" stroke="#552c39" stroke-width="6"/>
    <path d="M-16 452 321 464 840 452" fill="none" stroke="#fec17e" stroke-width="5"/>
    ${place('leaf', 53, 504, 2.17, -8)}${place('daisy', 55, 431, 1.53)}
    ${place('daisy', 114, 465, .87)}
  `
}

function night() {
  const track = [[52, 231], [170, 217], [294, 193], [424, 160], [549, 117], [660, 69]]
  return `${wash('night-sky', '#102447', '#234481', '#1bc1ac')}${wash('night-sea', '#2c93b2', '#142f5a')}
    ${sky('night')}
    <linearGradient id="rail-lights" x2=".16" y2="1">
      <stop stop-color="#c078ff" stop-opacity="0"/>
      <stop offset=".5" stop-color="#6399fa" stop-opacity=".38"/>
      <stop offset="1" stop-color="#60ffd0" stop-opacity=".78"/>
    </linearGradient>
    <path d="M0 91C206 245 238 35 538 137L800 192V-55H0Z" fill="url(#rail-lights)" opacity=".8"/>
    <path d="M267-46C318 247 687 133 800 289V-46Z" fill="url(#rail-lights)" opacity=".54"/>
    <path d="M11 0C96 92 217 88 378 102Q74 59 109 0Z" fill="url(#rail-lights)" opacity=".7"/>
    <g fill="#fffbed">
      ${repeat(56, i => `<circle cx="${(i * 183 + 32) % 797}" cy="${(i * 51 + i * i * 23) % 325}" r="${1 + i % 3 * .72}"/>`)}
      ${repeat(13, i => use('spark', i * 221 % 789, i * 277 % 327, .72 + i % 3 * .26))}
    </g>
    <circle cx="711" cy="70" r="100" fill="url(#rail-halo)"/>
    <path d="M743 25A53 53 0 1 1 681 109A58 58 0 0 0 743 25Z" fill="#ffefa5"/>
    <g fill="none" stroke="#ffdd8e" stroke-width="3">
      <path d="M-23 245Q397 205 702 54" stroke-width="13" stroke-dasharray="4 16"/>
      <path d="M-25 241Q398 201 699 50M-24 249Q399 209 704 58"/>
    </g>
    <g class="rail-express" transform="translate(509 133) rotate(-16)">
      ${place('local', 0, 0, .85)}
      <path d="M46-22 169-80 164-20Z" fill="#ffe697" opacity=".55"/>
    </g>
    ${track.map(([x, y]) => place('star', x, y, .75, -9)).join('')}
    <path d="M0 252Q184 203 294 304Q492 277 800 238V342H0Z" fill="#1a4166"/>
    ${sea('night', 323)}
    ${use('beacon', 96, 296, 1.42)}
    <circle cx="96" cy="262" r="50" fill="url(#rail-halo)"/>
    ${place('chief', 408, 370, 1.18, -8)}${use('mate', 608, 357, 1.34, 7)}
    <path d="M0 430H800V480H0Z" fill="#9e5237" stroke="#342844" stroke-width="6"/>
    <path d="M0 439H800" stroke="#ffc172" stroke-width="9"/>
    <path d="M0 451H800" stroke="#633534" stroke-width="4"/>
    ${use('paw', 337, 432, 1.1, 7)}${use('paw', 470, 430, 1.1, -9)}
    ${use('paw', 538, 438, 1.15, 13)}${use('paw', 692, 433, 1.16, -14)}
    ${place('pine', 22, 484, 1.16)}${place('pine', 113, 517, 1.21)}
  `
}

const painters = { venus, echo, woods, ice, valley, cape, night }

export function landscapes(stations) {
  return `<defs>${plates()}${stations.map(({ id }) =>
    `<g id="rail-view-${id}" stroke-linecap="round" stroke-linejoin="round">${painters[id]()}</g>`).join('')}</defs>`
}
