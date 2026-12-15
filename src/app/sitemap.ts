import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mana-site-alpha.vercel.app'

/**
 * Cada rota é adicionada aqui no mesmo PR que a cria.
 * Regra do epic: nunca publicar no sitemap uma URL que responda 404.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date()
  return [
    { url: `${SITE_URL}/`, lastModified: agora, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/cardapio`, lastModified: agora, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/planos`, lastModified: agora, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/eventos`, lastModified: agora, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/contato`, lastModified: agora, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/sobre`, lastModified: agora, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/galeria`, lastModified: agora, changeFrequency: 'monthly', priority: 0.6 },
  ]
}
