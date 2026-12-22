import { P5 } from './un'
import { G4 } from '../components/G4'
import { P9 } from '../components/P9'

export const g4 = [
  [
    'India',
    '🇮🇳',
    'Largest population, emerging economic power, major peacekeeping contributor, voice of the Global South.',
  ],
  [
    'Brazil',
    '🇧🇷',
    'Leading Latin American country; regional representation and Global South influence.',
  ],
  ['Germany', '🇩🇪', 'Major economy; large financial, development and humanitarian contributor.'],
  ['Japan', '🇯🇵', 'Major economy; significant UN contributions; peaceful post-war development.'],
]

export const pos = [
  [
    'United States',
    'Supports seats for India, Japan, Germany and two African countries; backs more Latin American and Caribbean representation.',
    'Yes, for named candidates',
    'Opposes extending veto to new members',
  ],
  [
    'United Kingdom',
    'Supports G4 and African representation; stresses Council effectiveness.',
    'Yes, G4 and Africa',
    'Does not support new veto holders',
  ],
  [
    'France',
    'Supports G4 and African permanent seats.',
    'Yes, G4 and Africa',
    'More open to discussing it; backs voluntary veto restraint in mass atrocities',
  ],
  [
    'Russia',
    'Supports India, Brazil and African representation.',
    'Opposes Germany and Japan',
    'Defends the existing veto system',
  ],
  [
    'China',
    'Supports greater developing-country and African representation.',
    'Opposes Japan; has not endorsed all of G4',
    'Has not endorsed every AU demand',
  ],
]

export const trig = [
  'Geopolitical realignment',
  'A major diplomatic breakthrough',
  'Strategic shifts among existing P5 members',
  'International crises that alter calculations',
  'Growing pressure for more representative governance',
]

export const p9 = [
  ...P5,
  ['India', '🇮🇳'],
  ['Brazil', '🇧🇷'],
  ['African representative I', '🌍'],
  ['African representative II', '🌍'],
]

export const chain = [
  'Geopolitical trigger',
  'Diplomatic realignment',
  'Negotiations',
  'Political compromise',
  'Potential institutional reform',
]

export const fins2: Record<string, [string, string[][]]> = {
  P5: ['The status quo: five permanent members since 1945.', P5],
  P6: [
    'My personal prediction: one new permanent member with equal veto. A possibility, not a promise.',
    P5,
  ],
  P9: ['My hypothetical thought experiment: nine permanent veto holders.', p9],
}

export const yrs = [
  ['2027', 'Trigger window', 'Q1–Q2 2027'],
  ['2028', 'Diplomatic realignment', ''],
  ['2029', 'Negotiations', ''],
  ['2030', 'Political compromise', ''],
  ['2031', 'Possible P5 → P6', 'A possibility, not a promise'],
]
