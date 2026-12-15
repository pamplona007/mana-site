import type { MetadataRoute } from 'next'
import { urlAbsoluta } from '@/app/seo'

/**
 * Cada rota é adicionada aqui no mesmo PR que a cria.
 * Regra do epic: nunca publicar no sitemap uma URL que responda 404.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: urlAbsoluta('/'), changeFrequency: 'monthly', priority: 1 },
    { url: urlAbsoluta('/cardapio'), changeFrequency: 'monthly', priority: 0.9 },
    { url: urlAbsoluta('/planos'), changeFrequency: 'monthly', priority: 0.9 },
    { url: urlAbsoluta('/eventos'), changeFrequency: 'monthly', priority: 0.8 },
    { url: urlAbsoluta('/contato'), changeFrequency: 'monthly', priority: 0.8 },
    { url: urlAbsoluta('/sobre'), changeFrequency: 'monthly', priority: 0.6 },
    { url: urlAbsoluta('/galeria'), changeFrequency: 'monthly', priority: 0.6 },
  ]
}
