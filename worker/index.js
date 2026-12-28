// Redirect the bare domain to www; serve the static site for everything else.
const CANONICAL_HOST = 'www.perfectocarwash.com'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.hostname === 'perfectocarwash.com') {
      url.hostname = CANONICAL_HOST
      url.protocol = 'https:'
      url.port = ''
      return Response.redirect(url.toString(), 301)
    }
    return env.ASSETS.fetch(request)
  },
}
