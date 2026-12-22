import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';
import { excludedInstagramPostIds } from '../src/data/instagram.ts';

const componentSource = await readFile(new URL('../src/components/InstagramFeed.astro', import.meta.url), 'utf8');
const componentScript = componentSource.match(/<script>\s*([\s\S]*?)\s*<\/script>/)?.[1];
assert.ok(componentScript, 'InstagramFeed.astro should contain its client script');

const executableScript = ts.transpileModule(componentScript, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None },
}).outputText;

class FakeElement {
  constructor(tagName = 'section') {
    this.tagName = tagName;
    this.dataset = {};
    this.children = [];
    this.attributes = {};
    this.listeners = new Map();
    this.hidden = false;
  }

  append(...elements) {
    this.children.push(...elements);
  }

  replaceChildren(...elements) {
    this.children = elements;
  }

  setAttribute(name, value) {
    this.attributes[name] = value;
  }

  addEventListener(name, handler) {
    this.listeners.set(name, handler);
  }

  dispatch(name) {
    this.listeners.get(name)?.();
  }
}

function mountFeed(fetchImpl, featuredActivities = []) {
  const status = new FakeElement('p');
  status.textContent = 'Cargando publicaciones de Instagram…';
  const skeleton = new FakeElement('div');
  const layout = new FakeElement('div');
  const feature = new FakeElement('div');
  const grid = new FakeElement('div');
  const more = new FakeElement('details');
  const moreLabel = new FakeElement('span');
  const moreGrid = new FakeElement('div');
  layout.hidden = true;
  more.hidden = true;
  const section = new FakeElement();
  section.dataset.feedUrl = 'https://worker.example/api/instagram-feed';
  section.dataset.excludedPostIds = excludedInstagramPostIds.join(',');
  section.dataset.featuredActivities = JSON.stringify(featuredActivities);
  section.querySelector = (selector) => ({
    '[data-feed-status]': status,
    '[data-feed-skeleton]': skeleton,
    '[data-feed-layout]': layout,
    '[data-feed-feature]': feature,
    '[data-feed-grid]': grid,
    '[data-feed-more]': more,
    '[data-feed-more-label]': moreLabel,
    '[data-feed-more-grid]': moreGrid,
  })[selector] || null;

  const document = {
    querySelectorAll: () => [section],
    createElement: (tagName) => new FakeElement(tagName),
  };

  new Function('document', 'fetch', 'Intl', executableScript)(document, fetchImpl, Intl);
  return { status, layout, feature, grid, more, moreLabel, moreGrid };
}

async function flushPromises() {
  await Promise.resolve();
  await new Promise((resolve) => setImmediate(resolve));
}

const post = {
  id: 'post-1',
  mediaType: 'CAROUSEL_ALBUM',
  mediaUrl: 'https://cdninstagram.example/post-1.jpg',
  permalink: 'https://www.instagram.com/p/post-1/',
  caption: 'Actividad escolar',
  timestamp: '2026-11-05T10:00:00Z',
};

const videoPost = {
  ...post,
  id: 'video-1',
  mediaType: 'VIDEO',
  mediaUrl: 'https://cdninstagram.example/video-1.mp4',
  permalink: 'https://www.instagram.com/reel/video-1/',
};

const graduation = {
  href: '/2026/12/18/licenciatura-octavo-basico-2026/',
  title: 'Licenciatura de 8° Básico 2026',
  excerpt: 'Ceremonia de licenciatura.',
  timestamp: '2026-12-18T15:00:00Z',
  mediaUrl: '/_astro/licenciatura.webp',
  mediaAlt: 'Estudiantes en la ceremonia.',
};

test('keeps an excluded post out of the homepage when the feed still contains it', async () => {
  const hiddenPost = { ...post, id: '18126866072071249' };
  const { feature, grid } = mountFeed(async () =>
    new Response(JSON.stringify({ posts: [hiddenPost, post] })),
  );
  await flushPromises();
  assert.equal(feature.children[0]?.href, '/instagram/publicacion/?id=post-1');
  assert.equal(grid.children.length, 0);
});

test('keeps the loading message until the feed response is ready', async () => {
  let resolveFetch;
  const pendingFetch = new Promise((resolve) => { resolveFetch = resolve; });
  const { status, layout, feature } = mountFeed(() => pendingFetch);

  assert.equal(status.textContent, 'Cargando publicaciones de Instagram…');
  assert.equal(layout.hidden, true);

  resolveFetch({ ok: true, json: async () => ({ posts: [post] }) });
  await flushPromises();

  assert.equal(status.hidden, true);
  assert.equal(layout.hidden, false);
  assert.equal(feature.children.length, 1);
});

test('shows the Instagram fallback when the feed request fails', async () => {
  const { status, grid } = mountFeed(() => Promise.reject(new Error('network unavailable')));
  await flushPromises();

  assert.equal(status.hidden, false);
  assert.equal(status.textContent, 'No pudimos cargar las publicaciones ahora. Puedes verlas directamente en Instagram.');
  assert.equal(grid.children.length, 0);
});

test('shows the empty-state message when no posts are available', async () => {
  const { status, grid } = mountFeed(() => Promise.resolve({ ok: true, json: async () => ({ posts: [] }) }));
  await flushPromises();

  assert.equal(status.hidden, false);
  assert.equal(status.textContent, 'Aún no hay publicaciones disponibles. Visita Instagram para ver las novedades.');
  assert.equal(grid.children.length, 0);
});

test('does not render videos even if the feed endpoint includes them', async () => {
  const { status, feature, grid, more } = mountFeed(() => Promise.resolve({
    ok: true,
    json: async () => ({ posts: [videoPost, post] }),
  }));
  await flushPromises();

  assert.equal(status.hidden, true);
  assert.equal(feature.children[0].href, '/instagram/publicacion/?id=post-1');
  assert.equal(grid.hidden, true);
  assert.equal(more.hidden, true);
});

test('links each post to its internal article and shows a fallback when its preview fails', async () => {
  const { status, feature } = mountFeed(() => Promise.resolve({ ok: true, json: async () => ({ posts: [post] }) }));
  await flushPromises();

  const [card] = feature.children;
  const [mediaFrame, content] = card.children;
  const [image, imageFallback] = mediaFrame.children;
  assert.equal(status.hidden, true);
  assert.equal(card.href, '/instagram/publicacion/?id=post-1');
  assert.equal(content.children[1].textContent, post.caption);
  assert.equal(image.src, post.mediaUrl);
  assert.equal(image.alt, post.caption);
  assert.equal(image.loading, 'lazy');

  image.dispatch('error');

  assert.equal(image.hidden, true);
  assert.equal(imageFallback.hidden, false);
  assert.equal(imageFallback.textContent, 'Vista previa no disponible');
});

test('groups the latest post, three companions, and up to three additional posts', async () => {
  const posts = Array.from({ length: 7 }, (_, index) => ({ ...post, id: `post-${index + 1}` }));

  for (const additionalCount of [0, 1, 3]) {
    const { feature, grid, more, moreLabel, moreGrid } = mountFeed((url) => {
      assert.equal(new URL(url).searchParams.get('limit'), '7');
      return Promise.resolve({ ok: true, json: async () => ({ posts: posts.slice(0, 4 + additionalCount) }) });
    });
    await flushPromises();

    assert.equal(feature.children[0].href, '/instagram/publicacion/?id=post-1');
    assert.deepEqual(grid.children.map((card) => card.href), [2, 3, 4].map((id) => `/instagram/publicacion/?id=post-${id}`));
    assert.deepEqual(
      moreGrid.children.map((card) => card.href),
      [5, 6, 7].slice(0, additionalCount).map((id) => `/instagram/publicacion/?id=post-${id}`),
    );
    assert.equal(more.hidden, additionalCount === 0);
    if (additionalCount === 1) assert.equal(moreLabel.textContent, 'Ver 1 publicación más');
    if (additionalCount === 3) assert.equal(moreLabel.textContent, 'Ver 3 publicaciones más');
  }
});

test('moves an editorial activity through the homepage as newer Instagram posts arrive', async () => {
  const newerPosts = Array.from({ length: 7 }, (_, index) => ({
    ...post,
    id: `new-${index + 1}`,
    timestamp: `2026-12-${19 + index}T12:00:00Z`,
  }));

  for (const [newerCount, expectedPosition] of [[0, 0], [1, 1], [4, 4], [7, -1]]) {
    const posts = [post, ...newerPosts.slice(0, newerCount)];
    const { feature, grid, moreGrid } = mountFeed(
      async () => Response.json({ posts }),
      [graduation],
    );
    await flushPromises();

    const cards = [...feature.children, ...grid.children, ...moreGrid.children];
    assert.equal(cards.findIndex((card) => card.href === graduation.href), expectedPosition);
    assert.equal(cards.length, Math.min(posts.length + 1, 7));
    if (newerCount === 0) {
      const [media, content] = cards[0].children;
      assert.equal(content.children[1].textContent, graduation.title);
      assert.equal(media.children[0].src, graduation.mediaUrl);
      assert.equal(media.children[0].alt, graduation.mediaAlt);
    } else {
      assert.equal(cards[0].href, `/instagram/publicacion/?id=new-${newerCount}`);
    }
  }
});

test('keeps editorial activities visible when Instagram is unavailable', async () => {
  const { feature, layout, status } = mountFeed(
    async () => { throw new Error('network unavailable'); },
    [graduation],
  );
  await flushPromises();

  assert.equal(layout.hidden, false);
  assert.equal(status.hidden, true);
  assert.equal(feature.children[0]?.href, graduation.href);
});
