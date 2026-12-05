// @TODO: Determine env by process.env - right now hardcoded to production
const getBaseUrl = () => {
  return 'https://orfleisher.com'
}

export const BASE_URL = getBaseUrl()

export const PORTFOLIO_HERO_VIDEO_SOURCES = [
  { src: '/videos/hero/placeholder-720p.webm', type: 'video/webm' },
  { src: '/videos/hero/placeholder-720p.mp4', type: 'video/mp4' },
  {
    src: '/videos/hero/placeholder-720p-av1.mp4',
    type: 'video/mp4; codecs=av01',
  },
]
