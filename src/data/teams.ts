import type { Team, Game } from '../types/ticket';

export const teams: Team[] = [
  { id: 'kia', name: 'KIA 타이거즈', stadium: '광주-KIA 챔피언스 필드', color: '#c8102e' },
  { id: 'lg', name: 'LG 트윈스', stadium: '잠실야구장', color: '#c30452' },
  { id: 'doosan', name: '두산 베어스', stadium: '잠실야구장', color: '#131230' },
  { id: 'samsung', name: '삼성 라이온즈', stadium: '대구 삼성 라이온즈 파크', color: '#074ca1' },
  { id: 'lotte', name: '롯데 자이언츠', stadium: '사직야구장', color: '#041e42' },
  { id: 'ssg', name: 'SSG 랜더스', stadium: '인천 SSG 랜더스필드', color: '#ce0e2d' },
  { id: 'hanwha', name: '한화 이글스', stadium: '대전 한화생명 볼파크', color: '#f37321' },
  { id: 'nc', name: 'NC 다이노스', stadium: '창원 NC 파크', color: '#315288' },
  { id: 'kt', name: 'KT 위즈', stadium: '수원 KT 위즈 파크', color: '#000000' },
  { id: 'kiwoom', name: '키움 히어로즈', stadium: '고척스카이돔', color: '#570514' }
];

const dates = ['2026.06.01', '2026.06.04', '2026.06.08'];
const times = ['18:30', '18:30', '14:00'];

export const games: Game[] = teams.flatMap((team, teamIndex) =>
  dates.map((date, index) => ({
    id: `${team.id}-${index + 1}`,
    teamId: team.id,
    opponent: teams[(teamIndex + index + 1) % teams.length].name,
    date,
    time: times[index],
    stadium: team.stadium
  }))
);
