// Serve the static Astro build and retire the former weather endpoint.

interface AssetsBinding {
  fetch: (request: Request) => Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
}

async function notFound(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url); url.pathname = '/404.html'; url.search = '';
  const asset = await env.ASSETS.fetch(new Request(url, { method: 'GET' }));
  const headers = new Headers(asset.headers); headers.set('X-Robots-Tag', 'noindex, follow'); headers.set('Cache-Control', 'no-store');
  return new Response(request.method === 'HEAD' ? null : asset.body, { status: 404, headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Canonical transport precedes error aliases and preserves path/query.
    if (url.hostname === 'www.mercadosanpedro.com' || url.hostname === 'mercadosanpedro.com' && url.protocol !== 'https:') {
      url.protocol = 'https:'; url.hostname = 'mercadosanpedro.com'; return Response.redirect(url.toString(), 301);
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    if (['/404', '/404/', '/404.html', '/404.html/'].includes(url.pathname)) return notFound(request, env);
    if (url.pathname === '/api/weather') {
      return new Response(
        request.method === 'HEAD' ? null : JSON.stringify({ error: 'Use the official SENAMHI forecast linked from the site.' }),
        { status: 410, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } },
      );
    }

    // Everything else is served from the static Astro build.
    const response = await env.ASSETS.fetch(request);
    return response.status === 404 ? notFound(request, env) : response;
  }
};
