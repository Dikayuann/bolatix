export type Standing = {
  pos: number
  flag: string
  name: string
  w: number
  d: number
  l: number
  gf: number
  ga: number
  pts: number
  isCurrent?: boolean
  group?: string
}

export type Match = {
  date: string
  home: string
  homeCode: string
  homeGoal: number
  awayGoal: number
  away: string
  awayCode: string
  status: string
}

export type TopScorer = {
  name: string
  goals: number
  flag: string
  code: string
  avatar: string
}

export type H2HStat = {
  label: string
  team1Val: string | number
  team2Val: string | number
  draw?: string | number | null
  team1Num: number
  team2Num: number
}

export type CompetitionStats = {
  competitionId: string
  standings?: Standing[]
  results?: Match[]
  topScorers?: TopScorer[]
  h2hStats?: H2HStat[]
  groupBy?: string
}

export const competitionStats: CompetitionStats[] = [
  {
    competitionId: 'garuda-championship',
    standings: [
      { pos: 1, flag: '🇮🇩', name: 'Indonesia', w: 3, d: 0, l: 0, gf: 7, ga: 1, pts: 9, isCurrent: true },
      { pos: 2, flag: '🇲🇿', name: 'Mozambique', w: 2, d: 0, l: 1, gf: 5, ga: 4, pts: 6 },
      { pos: 3, flag: '🇴🇲', name: 'Oman', w: 0, d: 1, l: 2, gf: 1, ga: 4, pts: 1 },
    ],
    results: [
      { date: '09 Jun 2026', home: '🇮🇩', homeCode: 'IDN', homeGoal: 3, awayGoal: 0, away: '🇲🇿', awayCode: 'MOZ', status: 'Selesai' },
      { date: '10 Jun 2026', home: '🇲🇿', homeCode: 'MOZ', homeGoal: 2, awayGoal: 1, away: '🇴🇲', awayCode: 'OMA', status: 'Selesai' },
      { date: '11 Jun 2026', home: '🇴🇲', homeCode: 'OMA', homeGoal: 0, awayGoal: 1, away: '🇮🇩', awayCode: 'IDN', status: 'Selesai' },
    ],
    topScorers: [
      { name: 'Marselino Ferdinan', goals: 4, flag: '🇮🇩', code: 'IDN', avatar: 'https://i.pravatar.cc/150?img=15' },
      { name: 'Geny Catamo', goals: 3, flag: '🇲🇿', code: 'MOZ', avatar: 'https://i.pravatar.cc/150?img=12' },
      { name: 'Rafael Struick', goals: 2, flag: '🇮🇩', code: 'IDN', avatar: 'https://i.pravatar.cc/150?img=17' },
    ],
    h2hStats: [
      { label: 'Probabilitas Menang', team1Val: '60%', team2Val: '20%', draw: '20%', team1Num: 60, team2Num: 20 },
      { label: 'Rata-rata Gol / Laga', team1Val: '2.3', team2Val: '1.2', team1Num: 2.3, team2Num: 1.2 },
      { label: 'Tembakan ke Gawang', team1Val: '7.5', team2Val: '4.0', team1Num: 7.5, team2Num: 4.0 },
      { label: 'Clean Sheets', team1Val: '4', team2Val: '1', team1Num: 4, team2Num: 1 },
    ],
  },
  {
    competitionId: 'asean-u19',
    groupBy: 'group',
    standings: [
      // Grup A
      { pos: 1, flag: '🇮🇩', name: 'Indonesia U19', w: 2, d: 0, l: 0, gf: 6, ga: 1, pts: 6, group: 'Grup A', isCurrent: true },
      { pos: 2, flag: '🇲🇾', name: 'Malaysia U19', w: 1, d: 0, l: 1, gf: 3, ga: 3, pts: 3, group: 'Grup A' },
      { pos: 3, flag: '🇵🇭', name: 'Filipina U19', w: 0, d: 1, l: 1, gf: 2, ga: 4, pts: 1, group: 'Grup A' },
      { pos: 4, flag: '🇧🇳', name: 'Brunei U19', w: 0, d: 1, l: 1, gf: 1, ga: 4, pts: 1, group: 'Grup A' },
      // Grup B
      { pos: 1, flag: '🇻🇳', name: 'Vietnam U19', w: 2, d: 0, l: 0, gf: 5, ga: 1, pts: 6, group: 'Grup B' },
      { pos: 2, flag: '🇱🇦', name: 'Laos U19', w: 1, d: 0, l: 1, gf: 2, ga: 3, pts: 3, group: 'Grup B' },
      { pos: 3, flag: '🇰🇭', name: 'Kamboja U19', w: 0, d: 1, l: 1, gf: 1, ga: 3, pts: 1, group: 'Grup B' },
      // Grup C
      { pos: 1, flag: '🇹🇭', name: 'Thailand U19', w: 2, d: 0, l: 0, gf: 4, ga: 1, pts: 6, group: 'Grup C' },
      { pos: 2, flag: '🇲🇲', name: 'Myanmar U19', w: 1, d: 0, l: 1, gf: 3, ga: 2, pts: 3, group: 'Grup C' },
      { pos: 3, flag: '🇹🇱', name: 'Timor Leste U19', w: 0, d: 1, l: 1, gf: 1, ga: 5, pts: 1, group: 'Grup C' },
    ],
    results: [
      { date: '07 Jun 2026', home: '🇮🇩', homeCode: 'IDN', homeGoal: 3, awayGoal: 0, away: '🇧🇳', awayCode: 'BRU', status: 'Selesai' },
      { date: '07 Jun 2026', home: '🇻🇳', homeCode: 'VIE', homeGoal: 2, awayGoal: 0, away: '🇰🇭', awayCode: 'KAM', status: 'Selesai' },
      { date: '07 Jun 2026', home: '🇹🇭', homeCode: 'THA', homeGoal: 2, awayGoal: 0, away: '🇹🇱', awayCode: 'TLS', status: 'Selesai' },
      { date: '08 Jun 2026', home: '🇮🇩', homeCode: 'IDN', homeGoal: 3, awayGoal: 1, away: '🇻🇳', awayCode: 'VIE', status: 'Selesai' },
    ],
    topScorers: [
      { name: 'Teerasil Dangda', goals: 5, flag: '🇹🇭', code: 'THA', avatar: 'https://i.pravatar.cc/150?img=18' },
      { name: 'Bùi Tiến Dũng', goals: 4, flag: '🇻🇳', code: 'VIE', avatar: 'https://i.pravatar.cc/150?img=19' },
      { name: 'Asnawi Mangkualam', goals: 3, flag: '🇮🇩', code: 'IDN', avatar: 'https://i.pravatar.cc/150?img=20' },
      { name: 'Myo Htet', goals: 2, flag: '🇲🇲', code: 'MYA', avatar: 'https://i.pravatar.cc/150?img=21' },
    ],
  },
  {
    competitionId: 'bri-super-league',
    standings: [
      { pos: 1, flag: '🇮🇩', name: 'Persib Bandung', w: 5, d: 1, l: 0, gf: 14, ga: 3, pts: 16, isCurrent: true },
      { pos: 2, flag: '🇮🇩', name: 'Persija Jakarta', w: 4, d: 2, l: 0, gf: 12, ga: 4, pts: 14 },
      { pos: 3, flag: '🇮🇩', name: 'Persebaya Surabaya', w: 3, d: 1, l: 2, gf: 10, ga: 7, pts: 10 },
      { pos: 4, flag: '🇮🇩', name: 'Borneo FC', w: 2, d: 1, l: 3, gf: 8, ga: 9, pts: 7 },
    ],
    results: [
      { date: '27 Agu 2026', home: '🇮🇩', homeCode: 'PSJ', homeGoal: 2, awayGoal: 1, away: '🇮🇩', awayCode: 'PSB', status: 'Selesai' },
      { date: '28 Agu 2026', home: '🇮🇩', homeCode: 'PBY', homeGoal: 1, awayGoal: 0, away: '🇮🇩', awayCode: 'BFC', status: 'Selesai' },
      { date: '02 Sep 2026', home: '🇮🇩', homeCode: 'PSB', homeGoal: 3, awayGoal: 1, away: '🇮🇩', awayCode: 'PBY', status: 'Selesai' },
    ],
    topScorers: [
      { name: 'Ezra Walian', goals: 6, flag: '🇮🇩', code: 'PSB', avatar: 'https://i.pravatar.cc/150?img=25' },
      { name: 'Muhammad Ridho', goals: 5, flag: '🇮🇩', code: 'PSJ', avatar: 'https://i.pravatar.cc/150?img=26' },
      { name: 'Osvaldo Haay', goals: 4, flag: '🇮🇩', code: 'PBY', avatar: 'https://i.pravatar.cc/150?img=27' },
      { name: 'Terens Puhiri', goals: 3, flag: '🇮🇩', code: 'BFC', avatar: 'https://i.pravatar.cc/150?img=28' },
    ],
  },
]

export const getCompetitionStats = (competitionId: string): CompetitionStats | undefined => {
  return competitionStats.find(s => s.competitionId === competitionId)
}
