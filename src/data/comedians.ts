export type MajorGenre = '漫才' | 'コント' | 'ピン'

export type Comedian = {
  id: string
  name: string
  members: string[]
  genres: {
    major: MajorGenre
    minor: string
  }[]
  youtubeUrl: string
  awards: string[]
}

export const sampleComedian: Comedian = {
  id: 'sandwichman',
  name: 'サンドイッチマン',
  members: ['伊達みきお', '富澤たけし'],
  genres: [{ major: '漫才', minor: 'しゃべくり' }],
  youtubeUrl: 'https://www.youtube.com/@sandwichman',
  awards: ['M-1グランプリ2018 優勝'],
}