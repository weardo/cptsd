import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import {
  Article,
  ArticleStatus,
  LearnSection,
  Story,
  StoryStatus,
  Resource,
  FeaturedContent,
  MentalHealthProfessional,
} from '@cptsd/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    const [articles, learnSections, stories, resources, featured, professionals] =
      await Promise.all([
        Article.find({
          status: ArticleStatus.PUBLISHED,
          publishedAt: { $lte: new Date() },
        })
          .sort({ publishedAt: -1 })
          .limit(200)
          .lean(),
        LearnSection.find({ status: 'PUBLISHED' }).sort({ order: 1 }).lean(),
        Story.find({ status: StoryStatus.APPROVED })
          .sort({ approvedAt: -1, createdAt: -1 })
          .limit(100)
          .lean(),
        Resource.find({ status: 'ACTIVE' })
          .sort({ type: 1, featured: -1, title: 1 })
          .lean(),
        FeaturedContent.find({ status: 'PUBLISHED' })
          .sort({ order: 1, createdAt: -1 })
          .limit(60)
          .lean(),
        MentalHealthProfessional.find({ status: 'ACTIVE' })
          .sort({ featured: -1, verified: -1, name: 1 })
          .lean(),
      ]);

    const payload = {
      generatedAt: new Date().toISOString(),
      articles: (articles as any[]).map((a) => ({
        id: a._id.toString(),
        title: a.title,
        slug: a.slug,
        excerpt: a.excerpt || a.summary || null,
        content: a.content || a.body || '',
        featuredImage: a.featuredImage || a.coverImageUrl || null,
        publishedAt: a.publishedAt?.toISOString?.() || null,
        updatedAt: a.updatedAt?.toISOString?.() || null,
        tags: a.tags || [],
        isLearnResource: Boolean(a.isLearnResource),
        featured: Boolean(a.featured),
        readingTime: a.readingTime || a.estimatedReadTime || null,
        seoTitle: a.seoTitle || a.title,
        seoDescription: a.seoDescription || a.metaDescription || a.excerpt || null,
      })),
      learnSections: (learnSections as any[]).map((s) => ({
        id: s._id.toString(),
        title: s.title,
        description: s.description || '',
        order: s.order ?? 0,
        items: (s.items || []).map((it: any) => ({
          type: it.type,
          title: it.title,
          description: it.description || '',
          articleSlug: it.articleSlug || null,
          externalUrl: it.externalUrl || null,
          order: it.order ?? 0,
        })),
      })),
      stories: (stories as any[]).map((st) => ({
        id: st._id.toString(),
        pseudonym: st.pseudonym,
        title: st.title || null,
        body: st.body,
        createdAt: st.createdAt?.toISOString?.() || null,
        updatedAt: st.updatedAt?.toISOString?.() || null,
      })),
      resources: (resources as any[]).map((r) => ({
        _id: r._id.toString(),
        type: r.type,
        title: r.title,
        description: r.description,
        url: r.url || undefined,
        phone: r.phone || undefined,
        region: r.region || undefined,
        languages: r.languages || [],
        tags: r.tags || [],
        isFeatured: Boolean(r.isFeatured || r.featured),
        createdAt: r.createdAt?.toISOString?.() || '',
        updatedAt: r.updatedAt?.toISOString?.() || '',
      })),
      featured: (featured as any[]).map((f) => ({
        _id: f._id.toString(),
        kind: f.kind,
        title: f.title,
        description: f.description || '',
        slug: f.slug || null,
        externalUrl: f.externalUrl || null,
        thumbnailUrl: f.thumbnailUrl || null,
        creatorName: f.creatorName || null,
        tags: f.tags || [],
        createdAt: f.createdAt?.toISOString?.() || '',
      })),
      professionals: (professionals as any[]).map((p) => ({
        _id: p._id.toString(),
        type: p.type,
        name: p.name,
        designation: p.designation || null,
        designationOther: p.designationOther || null,
        profilePicture: p.profilePicture || null,
        about: p.about || null,
        location: p.location || {},
        qualification: p.qualification || null,
        contact: p.contact || {},
        modeOfDelivery: p.modeOfDelivery,
        specializations: p.specializations || [],
        specializationOther: p.specializationOther || [],
        languages: p.languages || [],
        experienceYears: p.experienceYears ?? null,
        sessionDuration: p.sessionDuration ?? null,
        sessionFee: p.sessionFee || null,
        featured: Boolean(p.featured),
        verified: Boolean(p.verified),
        slug: p.slug || p._id.toString(),
        tags: p.tags || [],
        updatedAt: p.updatedAt?.toISOString?.() || '',
      })),
    };

    return NextResponse.json(payload, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  } catch (error) {
    console.error('Error building public CMS feed:', error);
    return NextResponse.json(
      { error: 'Failed to load public content' },
      { status: 500 }
    );
  }
}
