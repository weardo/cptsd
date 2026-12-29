import { MetadataRoute } from 'next';
import connectDB from '@/lib/mongodb';
import { VISUAL_GUIDES } from '@/lib/visualGuides';
import {
  Article,
  ArticleStatus,
  Story,
  StoryStatus,
  MentalHealthProfessional,
} from '@cptsd/db';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cptsd.in';
  const currentDate = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: currentDate, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/start-here`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/find-help`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/resources`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/mental-health-professionals`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/mental-health-professionals/submit`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/grounding`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/learn`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    ...VISUAL_GUIDES.map((g) => ({
      url: `${baseUrl}/learn/guides/${g.slug}`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { url: `${baseUrl}/blog`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/featured`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/stories`, lastModified: currentDate, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/stories/submit`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/community`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/support`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/live`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.75 },
    { url: `${baseUrl}/about`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/privacy`, lastModified: currentDate, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/terms`, lastModified: currentDate, changeFrequency: 'yearly', priority: 0.5 },
  ];

  const dynamicPages: MetadataRoute.Sitemap = [];

  try {
    await connectDB();

    const [articles, stories, professionals] = await Promise.all([
      Article.find({
        status: ArticleStatus.PUBLISHED,
        publishedAt: { $lte: new Date() },
      })
        .select('slug isLearnResource updatedAt publishedAt')
        .lean(),
      Story.find({ status: StoryStatus.APPROVED })
        .select('_id updatedAt createdAt')
        .lean(),
      MentalHealthProfessional.find({ status: 'ACTIVE' })
        .select('slug updatedAt createdAt')
        .lean(),
    ]);

    for (const art of articles as any[]) {
      if (!art.slug) continue;
      const prefix = art.isLearnResource ? '/learn/' : '/blog/';
      dynamicPages.push({
        url: `${baseUrl}${prefix}${art.slug}`,
        lastModified: (art.updatedAt || art.publishedAt || new Date()).toISOString(),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }

    for (const st of stories as any[]) {
      dynamicPages.push({
        url: `${baseUrl}/stories/${st._id.toString()}`,
        lastModified: (st.updatedAt || st.createdAt || new Date()).toISOString(),
        changeFrequency: 'monthly',
        priority: 0.65,
      });
    }

    for (const prof of professionals as any[]) {
      if (!prof.slug) continue;
      dynamicPages.push({
        url: `${baseUrl}/mental-health-professionals/${prof.slug}`,
        lastModified: (prof.updatedAt || prof.createdAt || new Date()).toISOString(),
        changeFrequency: 'weekly',
        priority: 0.85,
      });
    }
  } catch (err) {
    console.warn('Sitemap dynamic fetch skipped:', err instanceof Error ? err.message : err);
  }

  return [...staticPages, ...dynamicPages];
}
