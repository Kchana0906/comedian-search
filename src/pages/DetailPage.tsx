import { useParams } from 'react-router-dom'
import { comedians } from '../data/comedians'

function DetailPage() {
  const { id } = useParams()
  const comedian = comedians.find((c) => c.id === id)

  if (comedian === undefined) {
    return (
      <main>
        <p>芸人が見つかりませんでした。</p>
      </main>
    )
  }

  return (
    <main>
      <h1>{comedian.name}</h1>
      <p>{comedian.members.join(' / ')}</p>
      <p>
        {comedian.genres.map((genre) => `${genre.major}・${genre.minor}`).join('、')}
      </p>
      <p>
        {comedian.youtubeUrl !== '' ? (
          <a href={comedian.youtubeUrl} target="_blank" rel="noreferrer">
            YouTubeを見る
          </a>
        ) : (
          'YouTubeリンクなし'
        )}
      </p>
      <ul>
        {comedian.awards.map((award) => (
          <li key={award}>{award}</li>
        ))}
      </ul>
    </main>
  )
}

export default DetailPage
