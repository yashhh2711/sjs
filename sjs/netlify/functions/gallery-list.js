import { getStore } from '@netlify/blobs';

export default async () => {
  try {
    var store = getStore('gallery');
    var indexRaw = await store.get('index', { type: 'json' });
    var items = indexRaw || [];

    var withSrc = items.map(function (it) {
      return {
        id: it.id,
        caption: it.caption,
        category: it.category,
        createdAt: it.createdAt,
        src: it.type === 'blob' ? '/api/gallery-image?id=' + it.id : it.url
      };
    });

    return new Response(JSON.stringify(withSrc), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
};

export const config = { path: '/api/gallery-list' };
