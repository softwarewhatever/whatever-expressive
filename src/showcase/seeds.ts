/** Seed colors offered in the theme panel */
export const seedPresets = [
  { name: 'Violet', hex: '#6750A4' },
  { name: 'Blue', hex: '#0B57D0' },
  { name: 'Teal', hex: '#006A60' },
  { name: 'Green', hex: '#386A20' },
  { name: 'Orange', hex: '#B3500B' },
  { name: 'Pink', hex: '#B90063' },
] as const

/** Seeds that are hard to theme: very light, very dark, neon, or without color */
export const testSeeds = [
  { name: 'Rust', hex: '#8B3A00' },
  { name: 'Hot pink', hex: '#EC4899' },
  { name: 'Indigo', hex: '#6366F1' },
  { name: 'Charcoal', hex: '#1A1A1A' },
  { name: 'Red', hex: '#E60012' },
  { name: 'Yellow', hex: '#FFD600' },
  { name: 'Lime', hex: '#7CFF00' },
  { name: 'Cyan', hex: '#00E5FF' },
  { name: 'Navy', hex: '#001B4D' },
  { name: 'Gray', hex: '#808080' },
  { name: 'White', hex: '#FFFFFF' },
] as const
