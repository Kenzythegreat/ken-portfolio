export const FILES = [
  '2nd Post IG',
  '4th of July New',
  'Bad Domain',
  'Dayo Feedback from Raylu',
  'First Slide',
  'GTM Strat',
  'July 10 2026 - IG Post',
  'July 10 26 - LinkedIn Post',
  'July 6 2026',
  'July 9 2026 - IG Post',
  'Kelly at Arbor',
  'A reply is not a win yet',
  'Alessandro Feedback',
  'Fresh Angles Beat Bigger List LinkedIn Post',
  'July 13 2026 IG Post',
  'July 15 2026 IG Post',
  'July 17 IG POST NEW',
  "Your Domain isn't the biggest Problem",
  'CymatexAgency Neww',
  'Same List',
  'Segment Once',
  'Strategy',
  'Warm Domain New',
]

// Posters saved as .webp (smaller files) in public/photos, thumbnails in public/photos/thumbs.
export const WEBP_FILES = [
  'Veery 01 Beyond the office lease',
  'Veery 02 Before building anything',
  'Veery 03 Six things Office Memory knows',
  'Veery 04 Our AI doesnt give generic answers',
  'Veery 05 Build a place where people feel seen',
  'Veery 06 Software not staffing',
  'Veery 07 Office management isnt a service',
  'Veery 08 Coffee machine breaks three times',
  'Veery 09 Return to office isnt a trend',
  'Veery 10 Every vendor sends a photo',
  'Veery 11 The perfect office manager',
  'Veery 12 We build the memory',
  'Veery 13 We were never curating snacks',
  'Veery 14 Not how fast how right',
  'Veery 15 Signed Thursday ready by Sunday',
  'Veery 16 Before I built the AI',
  'Veery 17 Employees get the experience',
  'Veery 18 Let AI remember let people host',
  'Veery 19 I thought Veery was a person',
  'Veery 20 Hospitality isnt just a service',
  'Cymate 01 Why would I deceive you',
  'Cymate 02 Describe your outbound in one word',
  'Cymate 03 Follow-up spec 0002',
  'Ignite 01 3 days 75 teams 10 finalists',
  'Ignite 02 Black Friday GTM edition',
  'Ignite 03 7 days to go',
  'Cymate 04 Why us',
]


// ---- alt text -------------------------------------------------------------
// Posters are named after their headline ("Veery 05 Build a place where people feel seen"),
// so the alt text is derived from the file name; a few have hand-written overrides.
const ALT_OVERRIDES = {
  'July 15 2026 IG Post': 'Intent Signals Beat Sender Reputation (Cymate Instagram post)',
  'July 17 IG POST NEW': 'Stop Obsessing Over Reply Rate (Cymate Instagram post)',
  "Your Domain isn't the biggest Problem": "Your domain isn't the biggest problem (Cymate post)",
  'CymatexAgency Neww': 'Cymate named an Agency Workplaces Workplace Award 2026 winner',
  'Cymate 02 Describe your outbound in one word': 'Describe your outbound in one word (Cymate engagement post)',
  'Veery 05 Build a place where people feel seen': 'Build a place where people feel seen and welcomed (Veery founder post)',
}
const posterAlt = (name) => {
  if (ALT_OVERRIDES[name]) return ALT_OVERRIDES[name]
  const m = name.match(/^(Veery|Cymate|Ignite)\s+\d+\s+(.+)$/i)
  if (m) return `${m[2]} (${m[1]} social media poster)`
  if (/feedback/i.test(name)) return `Client feedback screenshot: ${name.replace(/\s*feedback.*$/i, '').trim() || name}`
  return `Campaign graphic: ${name}`
}
const gifAlt = (path) => {
  const base = path.split('/').pop().replace(/\.[a-z0-9]+$/i, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ')
  return `Animated GIF: ${base}`
}

export const IMAGES = [
  ...FILES.map((name) => ({
    kind: 'image',
    thumb: `/photos/thumbs/${encodeURIComponent(name)}.jpg`,
    full: `/photos/${encodeURIComponent(name)}.png`,
    alt: posterAlt(name),
  })),
  ...WEBP_FILES.map((name) => ({
    kind: 'image',
    thumb: `/photos/thumbs/${encodeURIComponent(name)}.jpg`,
    full: `/photos/${encodeURIComponent(name)}.webp`,
    alt: posterAlt(name),
  })),
]

const LABELED_FILES = [
  { name: 'proof', label: 'Inbox Management' },
  { name: 'proof 1', label: 'Lead Generation' },
  { name: 'proof 2', label: 'Email Infrastructure' },
  { name: 'proof 3', label: 'Email Infrastructure' },
  { name: 'proof 4', label: 'Campaign Management' },
  { name: 'proof 5', label: 'General VA Support' },
]

export const LABELED_IMAGES = LABELED_FILES.map(({ name, label }) => ({
  kind: 'image',
  thumb: `/photos/thumbs/${encodeURIComponent(name)}.jpg`,
  full: `/photos/${encodeURIComponent(name)}.png`,
  label,
  alt: `${label} results screenshot`,
}))

const TESTIMONIAL_FILES = ['testimonial 1', 'testimonial 2', 'testimonial 3', 'Testimonial']

export const TESTIMONIAL_IMAGES = TESTIMONIAL_FILES.map((name, i) => ({
  kind: 'image',
  thumb: `/photos/thumbs/${encodeURIComponent(name)}.jpg`,
  full: `/photos/${encodeURIComponent(name)}.png`,
  alt: `Client feedback screenshot ${i + 1}`,
}))

// Files dropped into src/assets/proof/* are picked up automatically (see the README there).
const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true })

const gifModules = import.meta.glob('../assets/proof/gifs/*.{gif,GIF,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})
export const GIFS = Object.keys(gifModules)
  .sort(byName)
  .map((path) => ({ kind: 'gif', thumb: gifModules[path], full: gifModules[path], alt: gifAlt(path) }))

const videoModules = import.meta.glob('../assets/proof/videos/*.{mp4,MP4,webm,mov,MOV}', {
  eager: true,
  query: '?url',
  import: 'default',
})
export const VIDEOS = Object.keys(videoModules)
  .sort(byName)
  .map((path) => ({ kind: 'video', src: videoModules[path] }))

// A carousel's slides can be images or short video clips (or a mix).
const carouselModules = import.meta.glob(
  '../assets/proof/carousels/*/*.{png,PNG,jpg,JPG,jpeg,webp,mp4,MP4,webm,mov,MOV}',
  { eager: true, query: '?url', import: 'default' },
)
const isVideoPath = (path) => /\.(mp4|webm|mov)$/i.test(path)
export const CAROUSELS = (() => {
  const groups = {}
  Object.keys(carouselModules)
    .sort(byName)
    .forEach((path) => {
      const folder = path.split('/').slice(-2, -1)[0]
      ;(groups[folder] ||= []).push({ src: carouselModules[path], isVideo: isVideoPath(path) })
    })
  return Object.entries(groups)
    .sort(([a], [b]) => byName(a, b))
    .map(([folder, slides]) => ({
      kind: 'carousel',
      title: folder.replace(/[-_]+/g, ' '),
      slides,
      cover: slides[0],
      alt: `${folder.replace(/[-_]+/g, ' ')} carousel, cover slide (${slides.length} slides)`,
    }))
})()

