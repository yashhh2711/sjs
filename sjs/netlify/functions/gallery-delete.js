import { getStore } from '@netlify/blobs';

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  var token = req.headers.get('x-admin-token');
  if (!token || token !== process.env.ADMIN_TOKEN) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  try {
    var body = await req.json();
    var id = body.id;
    if (!id) return new Response(JSON.stringify({ error: 'Missing id' }), { status: 400 });

    var store = getStore('gallery');
    await store.delete('photo-' + id);

    var indexRaw = await store.get('index', { type: 'json' });
    var items = (indexRaw || []).filter(function (it) { return it.id !== id; });
    await store.setJSON('index', items);

    return new Response(JSON.stringify({ success: true }), { headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
};

export const config = { path: '/api/gallery-delete' };
