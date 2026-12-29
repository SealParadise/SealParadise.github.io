import { savePNG } from './paper.js'

// Inline the definitions so the exported drawing can render offline, without
// another request for the artwork or any fonts inside the SVG.
async function expose(art, view, width, height, layers) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" width="${width}" height="${height}">${art}${layers}</svg>`
  const image = new Image()
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  await image.decode()
  return image
}

export async function develop(art, notes, index, crop) {
  const paper = document.createElement('canvas')
  const pen = paper.getContext('2d')
  if (crop) {
    paper.width = paper.height = 960
    const face = await expose(art, crop.view, 960, 960, `<use href="#portrait-${index}"/>`)
    pen.drawImage(face, 0, 0)
    return savePNG(paper, notes[index].name + ' · ' + crop.name)
  }

  // Give each exposure its own viewport. Branches and strokes beyond the
  // edge of one scene must not appear across the next photo's border.
  const rows = notes.map((_, i) =>
    `<svg y="${i*570}" width="960" height="570" overflow="hidden"><use href="#print-${i}"/></svg>`).join('')
  const [photos] = await Promise.all([expose(art, '0 0 960 1710', 1280, 2280, rows), document.fonts.ready])
  paper.width = 1440
  paper.height = 2880
  pen.fillStyle = '#fffaf0'
  pen.fillRect(0, 0, paper.width, paper.height)
  const sans = '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
  const serif = '"Songti SC",STSong,"Noto Serif CJK SC",SimSun,serif'
  pen.textBaseline = 'middle'
  for (const [i, { name, guest }] of notes.entries()) {
    const y = 80 + i * 885
    pen.drawImage(photos, 0, 760 * i, 1280, 760, 80, y, 1280, 760)
    pen.fillStyle = '#b84630'
    pen.font = '850 46px Nunito,sans-serif'
    pen.fillText('0' + (i + 1), 84, y + 818)
    pen.fillStyle = '#214759'
    pen.font = '700 43px ' + sans
    pen.fillText(name, 170, y + 818)
    pen.textAlign = 'right'
    pen.font = '550 38px ' + serif
    pen.fillText(guest, 1350, y + 818, 940)
    pen.textAlign = 'left'
  }
  pen.strokeStyle = '#ceae85'
  pen.lineWidth = 3
  pen.setLineDash([7, 11])
  pen.beginPath()
  pen.moveTo(80, 2730)
  pen.lineTo(1360, 2730)
  pen.stroke()
  pen.fillStyle = '#32696a'
  pen.font = '900 60px Nunito,sans-serif'
  pen.fillText('SealParadise', 80, 2798)
  pen.font = '750 47px ' + serif
  pen.textAlign = 'right'
  pen.fillText('海风照相亭', 1360, 2798)
  await savePNG(paper, '海风照相亭 · ' + notes.map(place => place.name).join('、'))
}
