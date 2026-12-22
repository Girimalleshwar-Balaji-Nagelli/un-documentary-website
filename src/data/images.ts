import dims from './imageDims.json'

const urls = import.meta.glob('../assets/images/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export type Slot = { id: string; caption: string; plate?: { title: string; text: string } }

export const imageUrl = (id: string) => urls[`../assets/images/${id}.webp`]
export const imageSize = (id: string) => (dims as Record<string, number[]>)[id]

export const CHAPTER_IMAGES: Record<number, Slot[]> = {
  1: [
    { id: 'c1-ruins', caption: 'A European city in ruins during the Second World War.' },
    { id: 'c1-sf', caption: 'The San Francisco Conference, April–June 1945.' },
    { id: 'c1-ga', caption: 'The first session of the General Assembly, London, 1946.' },
    {
      id: 'c1-charter',
      caption: '',
      plate: {
        title: '26 June 1945',
        text: 'The UN Charter is signed in San Francisco by 50 states; Poland signs later, making 51 founding members. It enters into force on 24 October 1945.',
      },
    },
  ],
  2: [
    { id: 'c2-chamber', caption: 'The Security Council chamber, New York.' },
    { id: 'c2-hq', caption: 'UN Headquarters, New York.' },
    { id: 'c2-flags', caption: 'Flags of member nations outside UN Headquarters.' },
    { id: 'c2-vote', caption: 'A Security Council vote (illustrative figures and tally).' },
  ],
  3: [
    {
      id: 'c3-plate',
      caption: '',
      plate: {
        title: '51 → 193',
        text: 'The UN began with 51 founding members in 1945 and has 193 member states today. Much of the growth followed decolonisation after 1945.',
      },
    },
    { id: 'c3-japan', caption: 'Post-war reconstruction in Japan: a composite illustration.' },
    {
      id: 'c3-germany',
      caption: 'Post-war reconstruction in West Germany: a composite illustration.',
    },
  ],
  4: [
    { id: 'c4-peace', caption: 'UN peacekeepers on patrol.' },
    { id: 'c4-aid', caption: 'UN humanitarian assistance.' },
    { id: 'c4-refugee', caption: 'A refugee camp.' },
    { id: 'c4-memorial', caption: 'Memorial to the victims of Srebrenica, Potočari.' },
  ],
  5: [
    { id: 'c5-au', caption: 'African Union headquarters, Addis Ababa.' },
    { id: 'c5-summit', caption: 'An international summit: the 2025 G20 in Johannesburg.' },
  ],
  6: [
    { id: 'c6-sc', caption: 'The Security Council in session.' },
    { id: 'c6-neg', caption: 'Diplomatic negotiations.' },
  ],
  7: [{ id: 'c7-band', caption: 'Flags of the five permanent members.' }],
  8: [
    { id: 'c8-ga', caption: 'The General Assembly Hall.' },
    { id: 'c8-charter', caption: 'The UN Charter, signed 26 June 1945.' },
  ],
  10: [
    {
      id: 'c8-neg',
      caption: 'Diplomatic negotiations: generic figures, not specific individuals.',
    },
  ],
}

export const COUNTRY_IMAGES: Slot[] = [
  { id: 'c7-us', caption: 'United States: positions summarised as in the matrix below.' },
  { id: 'c7-uk', caption: 'United Kingdom: positions summarised as in the matrix below.' },
  { id: 'c7-fr', caption: 'France: positions summarised as in the matrix below.' },
  { id: 'c7-ru', caption: 'Russia: positions summarised as in the matrix below.' },
  { id: 'c7-cn', caption: 'China: positions summarised as in the matrix below.' },
]
