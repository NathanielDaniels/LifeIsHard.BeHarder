export interface RaceSplit {
  leg: string;
  time: string;
  pace?: string;
}

/**
 * The stamp slapped over a finished race card.
 *
 * `width`/`height` are the asset's own pixel dimensions, not display size.
 * RaceCalendar renders every stamp at a fixed height and derives the width from
 * this ratio, so a differently shaped stamp drops in without touching layout.
 */
export interface RaceStamp {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Default: podiums and wins. */
export const STAMP_MISSION_ACCOMPLISHED: RaceStamp = {
  src: '/icons/Mission_Accomplished_Volt.webp',
  alt: 'Mission accomplished',
  width: 934,
  height: 408,
};

/** For races he completed without a podium. */
export const STAMP_FINISHED: RaceStamp = {
  src: '/icons/Finished_Volt.webp',
  alt: 'Finished',
  width: 934,
  height: 408,
};

export interface Race {
  date: string;
  name: string;
  location: string;
  coords: [number, number]; // [lng, lat] for map projection
  type: 'triathlon' | 'running';
  isTarget?: boolean;
  result?: string;
  resultNote?: string;
  /** Overrides the default Mission Accomplished stamp on a finished race. */
  stamp?: RaceStamp;
  splits?: RaceSplit[];
  distance?: string;
  course?: string;
  description?: string;
  championship?: string;
  website?: string;
  cityCode: string;
  stateFips: string;
}

export const SF_HOME: [number, number] = [-122.44, 37.76];

export const RACES_2026: Race[] = [
  {
    date: '2026-04-11',
    name: 'AlphaWin Napa Valley Triathlon',
    location: 'Napa Valley, CA',
    coords: [-122.29, 38.30],
    type: 'triathlon',
    distance: 'Sprint',
    course: '750m swim · 20km bike · 5km run',
    description: 'Season opener in wine country. 55 degrees, overcast skies, and a chance of rain over Lake Berryessa. Rolling backcountry roads above the lake on the bike. Not the easy start. The right start. First race, first statement.',
    championship: 'CA North State Championship',
    website: 'https://alpha.win/event/napa-valley-ca-2/',
    result: '1st · 1:29:05',
    splits: [
      { leg: 'Swim', time: '19:07', pace: '2:32/100m' },
      { leg: 'T1', time: '3:05' },
      { leg: 'Bike', time: '41:37', pace: '17.8 mph' },
      { leg: 'T2', time: '1:59' },
      { leg: 'Run', time: '23:15', pace: '7:29/mi' },
    ],
    cityCode: 'NPA',
    stateFips: '06',
  },
  {
    date: '2026-06-07',
    name: "Leon's Triathlon",
    location: 'Hammond, IN',
    coords: [-87.50, 41.58],
    type: 'triathlon',
    distance: 'Sprint',
    course: '750m swim · 18.7km bike · 5km run',
    description: 'Mission accomplished at America\'s Race. Patrick took 2nd at a USA Paratriathlon Nationals Qualifier Series race and punched his ticket to the USA Para Triathlon National Championships.',
    championship: 'USA Paratriathlon Nationals Qualifier Series',
    website: 'https://www.trisignup.com/Race/IN/Hammond/AmericaSRaceLeonSTriathlon',
    result: '2nd · 1:20:57',
    splits: [
      { leg: 'Swim', time: '17:08', pace: '2:17/100m' },
      { leg: 'T1', time: '2:18' },
      { leg: 'Bike', time: '35:43', pace: '19.5 mph' },
      { leg: 'T2', time: '2:23' },
      { leg: 'Run', time: '23:26', pace: '7:32/mi' },
    ],
    cityCode: 'HMD',
    stateFips: '18',
  },
  {
    date: '2026-06-28',
    name: 'Pleasant Prairie Triathlon',
    location: 'Pleasant Prairie, WI',
    coords: [-87.93, 42.55],
    type: 'triathlon',
    distance: 'Sprint',
    course: '750m swim · 23km bike · 5km run',
    description: 'Second podium in three weeks. Patrick backed up his Leon\'s result with another 2nd in the Nationals Qualifier Series, and laid down his fastest bike of the season at 20.8 mph. Wisconsin reps with Nationals in Milwaukee six weeks out.',
    championship: 'USA Paratriathlon Nationals Qualifier Series',
    website: 'https://www.pleasantprairietri.com/',
    result: '2nd · 1:26:16',
    splits: [
      { leg: 'Swim', time: '17:49', pace: '2:23/100m' },
      { leg: 'T1', time: '2:07' },
      { leg: 'Bike', time: '41:12', pace: '20.8 mph' },
      { leg: 'T2', time: '1:39' },
      { leg: 'Run', time: '23:28', pace: '7:33/mi' },
    ],
    cityCode: 'PPR',
    stateFips: '55',
  },
  {
    date: '2026-07-19',
    name: 'SuperTri Long Beach Legacy Triathlon',
    location: 'Long Beach, CA',
    coords: [-118.19, 33.77],
    type: 'triathlon',
    distance: 'Sprint',
    course: '750m swim · 20km bike · 5km run',
    description: 'Top step on the west coast. Patrick won Male PTS4 and placed 6th overall, running his fastest split of the season at 7:11/mi. Three qualifier races, three podiums, and a season best time. Nationals in three weeks.',
    championship: 'USA Paratriathlon Nationals Qualifier Series',
    website: 'https://by.supertri.com/long-beach/',
    result: '1st · 1:20:49',
    splits: [
      { leg: 'Swim', time: '14:48', pace: '1:58/100m' },
      { leg: 'T1', time: '3:51' },
      { leg: 'Bike', time: '38:09', pace: '19.5 mph' },
      { leg: 'T2', time: '1:41' },
      { leg: 'Run', time: '22:20', pace: '7:11/mi' },
    ],
    cityCode: 'LBC',
    stateFips: '06',
  },
  {
    date: '2026-08-09',
    name: 'USA Para Triathlon National Championships',
    location: 'Milwaukee, WI',
    coords: [-87.91, 43.04],
    type: 'triathlon',
    isTarget: true,
    distance: 'Sprint',
    course: '750m swim · 20km bike · 5km run',
    description:
      'Fourth at the national championship, and the first time off the podium all season. A rough swim put the race in trouble early. The lesson he carried out of Milwaukee had nothing to do with the placing.',
    championship: 'National Championship',
    website: 'https://www.usatriathlon.org/2026-usa-triathlon-nationals',
    result: '4th · 1:23:54',
    // Not the podium, so not the Mission Accomplished stamp. He finished.
    stamp: STAMP_FINISHED,
    splits: [
      { leg: 'Swim', time: '16:47', pace: '2:16/100m' },
      { leg: 'T1', time: '4:35' },
      { leg: 'Bike', time: '37:59', pace: '19.9 mph' },
      { leg: 'T2', time: '2:06' },
      { leg: 'Run', time: '22:30', pace: '7:19/mi' },
    ],
    cityCode: 'MKE',
    stateFips: '55',
  },
  {
    date: '2026-08-23',
    name: 'SuperTri Chicago Triathlon',
    location: 'Chicago, IL',
    coords: [-87.63, 41.88],
    type: 'triathlon',
    distance: 'Sprint',
    course: '750m swim · 24km bike · 5km run',
    description: 'Patrick won Para Male Ambulatory on the same lakefront that rebuilt him, finishing 164th of 2,386 athletes overall. Chicago took his leg in 2020. Six years later, he left with the state title.',
    championship: 'Illinois State Championship',
    website: 'https://by.supertri.com/chicago-triathlon/',
    result: '1st · 1:36:57',
    splits: [
      { leg: 'Swim', time: '16:45', pace: '2:13/100m' },
      { leg: 'T1', time: '6:44' },
      { leg: 'Bike', time: '45:51', pace: '19.6 mph' },
      { leg: 'T2', time: '3:17' },
      { leg: 'Run', time: '24:22', pace: '7:51/mi' },
    ],
    cityCode: 'CHI',
    stateFips: '17',
  },
  {
    date: '2026-10-25',
    name: 'San Diego Triathlon Challenge',
    location: 'La Jolla, CA',
    coords: [-117.27, 32.85],
    type: 'triathlon',
    distance: 'Long Course',
    course: '1.6km swim · 48km bike · 13km run',
    result: 'DNS',
    description:
      'Six sprint triathlons. Five podiums. San Diego was going to be Patrick’s first long-course triathlon. He woke up sick on race morning and made the tough call to sit this one out.',
    website: 'https://www.challengedathletes.org/events/2026-san-diego-triathlon-challenge/',
    cityCode: 'SDG',
    stateFips: '06',
  },
  {
    date: '2026-12-06',
    name: 'California International Marathon',
    location: 'Sacramento, CA',
    coords: [-121.49, 38.58],
    type: 'running',
    distance: 'Full Marathon',
    course: '42.2km',
    result: '4:03:01',
    resultNote: 'PR & BQ',
    stamp: STAMP_FINISHED,
    description:
      'Two weeks before CIM, Patrick asked Dan Tun to fly out and pace him. On race day, Patrick nearly called it at a medical tent. Dan got him moving again, and the two sprinted the final 200 meters together. Patrick took 14:16 off his Chicago time and qualified for Boston.',
    website: 'https://runsra.org/california-international-marathon/',
    cityCode: 'SAC',
    stateFips: '06',
  },
];

export const KEY_DATES = {
  accident: new Date('2020-11-01'),
  sobriety: new Date('2020-01-20'),
} as const;

/**
 * Season totals derived from RACES_2026 so display components can't drift
 * from the source data. A podium is any result placing 1st-3rd.
 */
export function getSeasonStats() {
  const finishes = RACES_2026.filter((race) => race.result && !['DNS', 'DNF', 'DSQ'].includes(race.result));
  return {
    finishes: finishes.length,
    states: new Set(finishes.map((r) => r.stateFips)).size,
    podiums: finishes.filter((r) => /^(1st|2nd|3rd)/.test(r.result ?? '')).length,
  };
}

export function getNextRace(): Race | undefined {
  const today = todayLocal();
  return RACES_2026.find((r) => parseLocalDate(r.date) >= today && !r.result);
}

// Parse 'YYYY-MM-DD' as local midnight, not UTC midnight.
// new Date('2026-04-11') = UTC midnight = April 10 5pm PST (wrong).
// parseLocalDate('2026-04-11') = local midnight April 11 (correct).
export function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function todayLocal(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function toLocalMidnight(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function getDaysUntil(date: Date): number {
  const target = toLocalMidnight(date);
  const now = todayLocal();
  return Math.max(0, Math.round((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
}

export function getDaysSince(date: Date): number {
  const target = toLocalMidnight(date);
  const now = todayLocal();
  return Math.round((now.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));
}
