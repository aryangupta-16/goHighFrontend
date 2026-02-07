// Map months to seasons
export const monthToSeasonMap: Record<string, string> = {
  January: 'Winter',
  February: 'Winter',
  March: 'Spring',
  April: 'Spring',
  May: 'Spring',
  June: 'Summer',
  July: 'Summer',
  August: 'Summer',
  September: 'Autumn',
  October: 'Autumn',
  November: 'Autumn',
  December: 'Winter',
  Monsoon: 'Monsoon', // Keep monsoon as-is
  'All year': 'All year',
}

// Map seasons to months (for display purposes)
export const seasonToMonthsMap: Record<string, string[]> = {
  Spring: ['March', 'April', 'May'],
  Summer: ['June', 'July', 'August'],
  Monsoon: ['June', 'July', 'August', 'September'],
  Autumn: ['September', 'October', 'November'],
  Winter: ['December', 'January', 'February'],
  'All year': ['All year'],
}

/**
 * Convert months array to seasons array
 * @param months - Array of month names
 * @returns Array of season names
 */
export function mapMonthsToSeasons(months: string[]): string[] {
  if (!months || months.length === 0) return []

  const seasons = new Set<string>()
  months.forEach(month => {
    const season = monthToSeasonMap[month]
    if (season) {
      seasons.add(season)
    }
  })

  return Array.from(seasons)
}

/**
 * Check if a trek's months/seasons match any of the selected seasons
 * @param trekSeasons - Trek's bestSeasons array (can be months or seasons)
 * @param selectedSeasons - User selected seasons
 * @returns true if there's a match
 */
export function matchesSeasonFilter(
  trekSeasons: string[] | undefined,
  selectedSeasons: string[]
): boolean {
  if (!trekSeasons || trekSeasons.length === 0) return false
  if (selectedSeasons.length === 0) return true
  if (trekSeasons.includes('All year') || selectedSeasons.includes('All year')) return true

  // Convert trek's months/seasons to seasons for comparison
  const trekSeasonsNormalized = mapMonthsToSeasons(trekSeasons)

  // Also check direct matches (in case data already has seasons)
  const allTrekValues = [...trekSeasons, ...trekSeasonsNormalized]

  return selectedSeasons.some(selectedSeason =>
    allTrekValues.includes(selectedSeason)
  )
}
