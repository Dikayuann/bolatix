export type Competition = {
  id: string;
  name: string;
  type: 'timnas' | 'club';
  description?: string;
  group?: string;
}

export const competitions: Competition[] = [
  {
    id: 'garuda-championship',
    name: 'GARUDA CHAMPIONSHIP SERIES',
    type: 'timnas',
    description: 'International championship',
  },
  {
    id: 'asean-u19',
    name: 'ASEAN U19 BOYS\' CHAMPIONSHIP 2026',
    type: 'timnas',
    description: 'Youth championship',
  },
  {
    id: 'bri-super-league',
    name: 'BRI SUPER LEAGUE',
    type: 'club',
    description: 'Indonesian club football league',
  },
]

export const getCompetition = (id: string): Competition | undefined => {
  return competitions.find(c => c.id === id)
}

export const getCompetitionName = (id: string): string => {
  return getCompetition(id)?.name || id
}
