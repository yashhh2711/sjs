import { getStore } from '@netlify/blobs';

export default async (req) => {
  var url = new URL(req.url);
  var id = url.searchParams.get('id');
  if (!id) return new Response('Missing id', { status: 400 });

  var store = getStore('gallery');
  var key = 'photo-' + id;
  var blob = await store.get(key, { type: 'arrayBuffer' });
  if (!blob) return new Response('Not found', { status: 404 });

  var meta = await store.getMetadata(key);
  var contentType = (meta && meta.metadata && meta.metadata.contentType) || 'image/jpeg';

  return new Response(blob, {
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=31536000, immutable'
    }
  });
};

export const config = { path: '/api/gallery-image' };
