import { Link } from 'react-router-dom'
import { type Comedian } from '../data/comedians'

type Props = {
  comedian: Comedian
  isFavorite: (id: string) => boolean
  addFavorite: (id: string) => void
  removeFavorite: (id: string) => void
}

function ComedianCard({ comedian, isFavorite, addFavorite, removeFavorite }: Props) {
  const favorited = isFavorite(comedian.id)

  function handleFavoriteClick(): void {
    if (favorited) {
      removeFavorite(comedian.id)
    } else {
      addFavorite(comedian.id)
    }
  }

  return (
    <div>
      <Link to={`/comedian/${comedian.id}`}>
        <h2>{comedian.name}</h2>
      </Link>
      <p>{comedian.members.join(' / ')}</p>
      <p>
        {comedian.genres.map((genre) => `${genre.major}・${genre.minor}`).join('、')}
      </p>
      <button onClick={handleFavoriteClick}>
        {favorited ? 'お気に入り解除' : 'お気に入り登録'}
      </button>
    </div>
  )
}

export default ComedianCard
