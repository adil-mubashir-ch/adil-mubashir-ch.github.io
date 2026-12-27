export interface Piece { file: string; w: number; h: number; name: string; date: string; post: string }

// Newest first. Files live in public/art as <file>.webp (large) and <file>-s.webp (thumbnail).
export const ART: Piece[] = [
  { file: 'night-deer', w: 1200, h: 1599, name: 'A deer in a night meadow, under an aurora', date: 'June 2026', post: 'DZn3xFst8Vr' },
  { file: 'hill-path', w: 1200, h: 1599, name: 'A traveller on a hill path', date: 'June 2026', post: 'DZkzvhlDTfI' },
  { file: 'cat-sunflowers', w: 1200, h: 1599, name: 'A cat, a bay and sunflowers', date: 'June 2026', post: 'DZiXFhBjXCi' },
  { file: 'tulip-field', w: 1200, h: 1599, name: 'Shooting stars over a tulip field', date: 'June 2026', post: 'DZfrHeDjVe3' },
  { file: 'cloud-hill', w: 1200, h: 1599, name: 'A very tall cloud', date: 'June 2026', post: 'DZc1pD9DTyx' },
  { file: 'lake-house', w: 1200, h: 1500, name: 'A house on the lake', date: 'April 2026', post: 'DWmNzASDdu4' },
  { file: 'rock-tower', w: 1200, h: 834, name: 'Rock towers and waterfalls', date: 'March 2026', post: 'DWkDcfWDYsx' },
  { file: 'lamp-sketch', w: 1200, h: 1200, name: 'Street lamp and flowers, in watercolour', date: 'April 2024', post: 'C5OyyBkt2R_' },
  { file: 'forest-light', w: 1200, h: 1515, name: 'Light in a forest', date: 'March 2024', post: 'C4a5smJtZRv' },
  { file: 'green-valley', w: 1200, h: 1515, name: 'A green valley', date: 'January 2024', post: 'C2h4VtYtBN9' },
  { file: 'mountain-river', w: 1200, h: 1500, name: 'Mountain and river', date: 'January 2024', post: 'C2cVt1Btmsk' },
  { file: 'frieren', w: 1200, h: 1516, name: 'Frieren, fan art', date: 'December 2023', post: 'C1T-ERcNjIu' },
]
