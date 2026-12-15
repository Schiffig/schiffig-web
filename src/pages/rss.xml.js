import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../site';

export async function GET(context) {
  const artikel = (await getCollection('blog', ({ data }) => !data.entwurf)).sort(
    (a, b) => b.data.datum.valueOf() - a.data.datum.valueOf(),
  );
  return rss({
    title: `${SITE.name} – Blog`,
    description: SITE.beschreibung,
    site: context.site,
    customData: '<language>de-ch</language>',
    items: artikel.map((a) => ({
      title: a.data.titel,
      description: a.data.teaser,
      pubDate: a.data.datum,
      categories: [a.data.rubrik],
      author: a.data.autor,
      link: `/blog/${a.id}/`,
    })),
  });
}
