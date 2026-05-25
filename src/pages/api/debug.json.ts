import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ request }) => {

  const headers = Object.fromEntries(
    request.headers.entries()
  );

  return new Response(
    JSON.stringify(headers, null, 2),
    {
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );
};