import rss from '@astrojs/rss';
import { guides } from '~/data/gaming';
import { SITE } from 'astrowind:config';
export async function GET(context) { return rss({ title: SITE.name, description: 'Guias y analisis de GamingToolkit', site: context.site ?? SITE.site, items: guides.map((guide) => ({ title: guide.title, description: guide.excerpt, pubDate: new Date(guide.date), link: '/guias/' + guide.slug })) }); }
