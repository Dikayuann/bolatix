import persijaLogo from '../assets/persija.png'
import persibLogo from '../assets/persib.png'
import persebayaLogo from '../assets/persebaya.png'
import borneoLogo from '../assets/borneo.png'
import idnvsmozImg from '../assets/idnvsmoz.png'
import idnvsvietImg from '../assets/idnvsviet.png'
import { getCompetitionName } from './competitions'

export type MatchData = {
  id: string;
  type: 'timnas' | 'club';
  competitionId: string;
  title: string;
  shortCode?: string;
  date: string;
  time: string;
  location: string;
  stadium: string;
  tag?: string;
  imageBg?: string;
  graphic?: string;
  isLagaBesar?: boolean;
  matchday?: string;
  group?: string;
  team1?: { name: string; code: string; logo?: string; color?: string };
  team2?: { name: string; code: string; logo?: string; color?: string };
}

export const getMatchSeries = (match: MatchData): string => {
  return getCompetitionName(match.competitionId)
}

export const timnasMatches: MatchData[] = [
  // GARUDA CHAMPIONSHIP SERIES
  {
    id: 'timnas-1',
    type: 'timnas',
    competitionId: 'garuda-championship',
    title: 'INDONESIA VS MOZAMBIK',
    shortCode: 'MOZ',
    date: '09-06-2026',
    time: '20:00',
    location: 'Stadion Gelora Bung Karno, Jakarta',
    stadium: 'Stadion Gelora Bung Karno',
    tag: 'SENIOR',
    imageBg: 'bg-[#f8bd00]',
    graphic: idnvsmozImg,
    team1: { name: 'INDONESIA', code: '🇮🇩', logo: undefined, color: 'bg-[#DC143C]' },
    team2: { name: 'MOZAMBIK', code: '🇲🇿', logo: undefined, color: 'bg-[#FFD700]' },
  },
  {
    id: 'timnas-1b',
    type: 'timnas',
    competitionId: 'garuda-championship',
    title: 'MOZAMBIK VS OMAN',
    date: '10-06-2026',
    time: '19:00',
    location: 'Stadion Gelora Bung Karno, Jakarta',
    stadium: 'Stadion Gelora Bung Karno',
    tag: 'SENIOR',
    imageBg: 'bg-[#f8bd00]',
    team1: { name: 'MOZAMBIK', code: '🇲🇿', logo: undefined, color: 'bg-[#FFD700]' },
    team2: { name: 'OMAN', code: '🇴🇲', logo: undefined, color: 'bg-[#CE1126]' },
  },

  // ASEAN U19 BOYS' CHAMPIONSHIP 2026
  {
    id: 'timnas-2a',
    type: 'timnas',
    competitionId: 'asean-u19',
    group: 'Grup A',
    title: 'INDONESIA U19 VS VIETNAM U19',
    shortCode: 'VIE',
    date: '07-06-2026',
    time: '19:30',
    location: 'Stadion Utama Sumatera Utara, Medan',
    stadium: 'Stadion Utama Sumatera Utara',
    tag: 'U19 MEN',
    imageBg: 'bg-[#f8bd00]',
    graphic: idnvsvietImg,
    team1: { name: 'INDONESIA U19', code: '🇮🇩', logo: undefined, color: 'bg-[#DC143C]' },
    team2: { name: 'VIETNAM U19', code: '🇻🇳', logo: undefined, color: 'bg-[#FFD700]' },
  },
  {
    id: 'timnas-2a-alt',
    type: 'timnas',
    competitionId: 'asean-u19',
    group: 'Grup A',
    title: 'INDONESIA U19 VS BRUNEI U19',
    date: '08-06-2026',
    time: '19:30',
    location: 'Stadion Utama Sumatera Utara, Medan',
    stadium: 'Stadion Utama Sumatera Utara',
    tag: 'U19 MEN',
    imageBg: 'bg-[#f8bd00]',
    team1: { name: 'INDONESIA U19', code: '🇮🇩', logo: undefined, color: 'bg-[#DC143C]' },
    team2: { name: 'BRUNEI U19', code: '🇧🇳', logo: undefined, color: 'bg-[#FFCC00]' },
  },
  {
    id: 'timnas-2b',
    type: 'timnas',
    competitionId: 'asean-u19',
    group: 'Grup A',
    title: 'MALAYSIA U19 VS FILIPINA U19',
    date: '08-06-2026',
    time: '19:00',
    location: 'Stadion Utama Sumatera Utara, Medan',
    stadium: 'Stadion Utama Sumatera Utara',
    tag: 'U19 MEN',
    imageBg: 'bg-[#f8bd00]',
    team1: { name: 'MALAYSIA', code: '🇲🇾', logo: undefined, color: 'bg-[#FFCC00]' },
    team2: { name: 'FILIPINA', code: '🇵🇭', logo: undefined, color: 'bg-[#0033FF]' },
  },
  {
    id: 'timnas-2c',
    type: 'timnas',
    competitionId: 'asean-u19',
    group: 'Grup B',
    title: 'VIETNAM U19 VS KAMBOJA U19',
    date: '07-06-2026',
    time: '17:00',
    location: 'Stadion Mỹ Đình, Hà Nội',
    stadium: 'Stadion Mỹ Đình',
    tag: 'U19 MEN',
    imageBg: 'bg-[#f8bd00]',
    team1: { name: 'VIETNAM', code: '🇻🇳', logo: undefined, color: 'bg-[#FFD700]' },
    team2: { name: 'KAMBOJA', code: '🇰🇭', logo: undefined, color: 'bg-[#003478]' },
  },
  {
    id: 'timnas-2d',
    type: 'timnas',
    competitionId: 'asean-u19',
    group: 'Grup B',
    title: 'LAOS U19 VS VIETNAM U19',
    date: '08-06-2026',
    time: '17:00',
    location: 'Stadion Mỹ Đình, Hà Nội',
    stadium: 'Stadion Mỹ Đình',
    tag: 'U19 MEN',
    imageBg: 'bg-[#f8bd00]',
    team1: { name: 'LAOS', code: '🇱🇦', logo: undefined, color: 'bg-[#CE1126]' },
    team2: { name: 'VIETNAM', code: '🇻🇳', logo: undefined, color: 'bg-[#FFD700]' },
  },
  {
    id: 'timnas-2e',
    type: 'timnas',
    competitionId: 'asean-u19',
    group: 'Grup C',
    title: 'MYANMAR U19 VS THAILAND U19',
    date: '07-06-2026',
    time: '18:00',
    location: 'Stadion Suphachalasai, Bangkok',
    stadium: 'Stadion Suphachalasai',
    tag: 'U19 MEN',
    imageBg: 'bg-[#f8bd00]',
    team1: { name: 'MYANMAR', code: '🇲🇲', logo: undefined, color: 'bg-[#FFCC00]' },
    team2: { name: 'THAILAND', code: '🇹🇭', logo: undefined, color: 'bg-[#0033FF]' },
  },
  {
    id: 'timnas-2f',
    type: 'timnas',
    competitionId: 'asean-u19',
    group: 'Grup C',
    title: 'TIMOR LESTE U19 VS MYANMAR U19',
    date: '08-06-2026',
    time: '18:00',
    location: 'Stadion Suphachalasai, Bangkok',
    stadium: 'Stadion Suphachalasai',
    tag: 'U19 MEN',
    imageBg: 'bg-[#f8bd00]',
    team1: { name: 'TIMOR LESTE', code: '🇹🇱', logo: undefined, color: 'bg-[#000000]' },
    team2: { name: 'MYANMAR', code: '🇲🇲', logo: undefined, color: 'bg-[#FFCC00]' },
  }
]

export const briMatches: MatchData[] = [
  {
    id: 'bri-1',
    type: 'club',
    competitionId: 'bri-super-league',
    title: 'PERSIJA VS PERSIB',
    date: '27 Agustus',
    time: '19:00',
    location: 'Jakarta International Stadium, Jakarta',
    stadium: 'Jakarta International Stadium',
    isLagaBesar: true,
    matchday: 'Matchday 1',
    team1: { name: 'PERSIJA', code: 'PSJ', logo: persijaLogo },
    team2: { name: 'PERSIB', code: 'PSB', logo: persibLogo },
  },
  {
    id: 'bri-2',
    type: 'club',
    competitionId: 'bri-super-league',
    title: 'PERSEBAYA VS BORNEO FC',
    date: '28 Agustus',
    time: '15:00',
    location: 'Stadion Gelora Bung Tomo, Surabaya',
    stadium: 'Stadion Gelora Bung Tomo',
    isLagaBesar: false,
    matchday: 'Matchday 1',
    team1: { name: 'PERSEBAYA', code: 'PBY', logo: persebayaLogo, color: 'bg-[#198754]' },
    team2: { name: 'BORNEO FC', code: 'BFC', logo: borneoLogo, color: 'bg-[#DC3545]' },
  },
  {
    id: 'bri-3',
    type: 'club',
    competitionId: 'bri-super-league',
    title: 'PERSIB VS PERSEBAYA',
    date: '02 September',
    time: '18:30',
    location: 'Stadion Gelora Bandung Lautan Api, Bandung',
    stadium: 'Stadion Gelora Bandung Lautan Api',
    isLagaBesar: true,
    matchday: 'Matchday 2',
    team1: { name: 'PERSIB', code: 'PSB', logo: persibLogo },
    team2: { name: 'PERSEBAYA', code: 'PBY', logo: persebayaLogo, color: 'bg-[#198754]' },
  },
  {
    id: 'bri-4',
    type: 'club',
    competitionId: 'bri-super-league',
    title: 'BORNEO FC VS PERSIJA',
    date: '05 September',
    time: '16:00',
    location: 'Stadion Segiri, Samarinda',
    stadium: 'Stadion Segiri',
    isLagaBesar: false,
    matchday: 'Matchday 2',
    team1: { name: 'BORNEO FC', code: 'BFC', logo: borneoLogo, color: 'bg-[#DC3545]' },
    team2: { name: 'PERSIJA', code: 'PSJ', logo: persijaLogo },
  },
  {
    id: 'bri-5',
    type: 'club',
    competitionId: 'bri-super-league',
    title: 'PERSEBAYA VS PERSIJA',
    date: '10 September',
    time: '19:00',
    location: 'Stadion Gelora Bung Tomo, Surabaya',
    stadium: 'Stadion Gelora Bung Tomo',
    isLagaBesar: true,
    matchday: 'Matchday 3',
    team1: { name: 'PERSEBAYA', code: 'PBY', logo: persebayaLogo, color: 'bg-[#198754]' },
    team2: { name: 'PERSIJA', code: 'PSJ', logo: persijaLogo },
  },
  {
    id: 'bri-6',
    type: 'club',
    competitionId: 'bri-super-league',
    title: 'PERSIB VS BORNEO FC',
    date: '12 September',
    time: '15:30',
    location: 'Stadion Si Jalak Harupat, Bandung',
    stadium: 'Stadion Si Jalak Harupat',
    isLagaBesar: false,
    matchday: 'Matchday 3',
    team1: { name: 'PERSIB', code: 'PSB', logo: persibLogo },
    team2: { name: 'BORNEO FC', code: 'BFC', logo: borneoLogo, color: 'bg-[#DC3545]' },
  }
]
