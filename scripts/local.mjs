// Only the published site is accessible to local preview and measurement.
export function publicPath(path) {
  return /^\/(?:(?:assets|medias|archives|categories|tags|about|friends|fishing|postcards|library|observatory|walk|booth|train|voyage|page|\d{4})(?:\/|$)|(?:404\.html|index\.html|atom\.xml|robots\.txt|sitemap\.xml|search\.xml|favicon\.png)?$)/.test(path) &&
    !path.includes('\\') && !path.includes('\0') && !path.split('/').some(part => part.startsWith('.'))
}
