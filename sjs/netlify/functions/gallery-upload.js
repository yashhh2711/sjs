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
    var imageBase64 = body.imageBase64;
    var contentType = body.contentType;
    var imageUrl = body.imageUrl;
    var caption = body.caption || '';
    var category = body.category || 'Events';

    var store = getStore('gallery');
    var id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    var newItem;

    if (imageBase64 && contentType) {
      var binary = Buffer.from(imageBase64, 'base64');
      if (binary.length > 5 * 1024 * 1024) {
        return new Response(JSON.stringify({ error: 'Image too large (max 5MB)' }), { status: 400 });
      }
      await store.set('photo-' + id, binary, { metadata: { contentType: contentType } });
      newItem = { id: id, type: 'blob', contentType: contentType, caption: caption, category: category, createdAt: new Date().toISOString() };
    } else if (imageUrl) {
      newItem = { id: id, type: 'url', url: imageUrl, caption: caption, category: category, createdAt: new Date().toISOString() };
    } else {
      return new Response(JSON.stringify({ error: 'Missing image data' }), { status: 400 });
    }

    var indexRaw = await store.get('index', { type: 'json' });
    var items = indexRaw || [];
    items.unshift(newItem);
    await store.setJSON('index', items);

    return new Response(JSON.stringify(newItem), { headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
};

export const config = { path: '/api/gallery-upload' };
