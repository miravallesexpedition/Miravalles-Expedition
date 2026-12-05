const baseUrl = 'https://miravallesexpedition.com'

export default function sitemap() {
  return [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/galeria`, changeFrequency: 'monthly', priority: 0.8 }
  ]
}
