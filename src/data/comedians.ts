export const MAJOR_GENRES = ['漫才', 'コント', 'ピン'] as const
export type MajorGenre = typeof MAJOR_GENRES[number]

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

export const comedians: Comedian[] = [
  {
    id: 'sandwichman',
    name: 'サンドイッチマン',
    members: ['伊達みきお', '富澤たけし'],
    genres: [{ major: '漫才', minor: 'コント漫才' }],
    youtubeUrl: '',
    awards: ['M-1グランプリ2007 優勝'],
  },
  {
    id: 'mamatarte',
    name: 'ママタルト',
    members: ['大鶴肥満', '檜原洋平'],
    genres: [{ major: '漫才', minor: 'コント漫才' }],
    youtubeUrl: 'https://www.youtube.com/@ママタルト本物チャンネル',
    awards: ['M-1グランプリ2024・2025 ファイナリスト'],
  },
  {
    id: 'kuroobi',
    name: '黒帯',
    members: ['大西進', 'てらうち'],
    genres: [{ major: '漫才', minor: 'しゃべくり' }],
    youtubeUrl: 'https://www.youtube.com/@kuroobikaigi',
    awards: ['THE SECOND 〜漫才トーナメント〜2026 ファイナリスト'],
  },
  {
    id: 'jarujaru',
    name: 'ジャルジャル',
    members: ['後藤淳平', '福徳秀介'],
    genres: [{ major: 'コント', minor: 'シュール' }],
    youtubeUrl: 'https://www.youtube.com/@jarujarutower365',
    awards: ['キングオブコント2020 優勝'],
  },
  {
    id: 'gerrardon',
    name: 'ジェラードン',
    members: ['かみちぃ', 'アタック西本'],
    genres: [{ major: 'コント', minor: 'キャラコント' }],
    youtubeUrl: 'https://www.youtube.com/@gerrardon',
    awards: ['キングオブコント2026 優勝'],
  },
]