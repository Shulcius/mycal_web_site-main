import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date()
    // только канонические пути (без hash — якоря не для sitemap)
    return [
        { url: SITE_URL, lastModified: now, changeFrequency: 'monthly', priority: 1 },
        { url: `${SITE_URL}/portfolio`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${SITE_URL}/technologies`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
        { url: `${SITE_URL}/team`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ]
}