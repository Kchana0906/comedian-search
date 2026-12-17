import { Link } from 'react-router-dom'
import { comedians } from '../data/comedians'
import ComedianCard from '../components/ComedianCard'

type Props = {
  favoriteIds: string[]
  isFavorite: (id: string) => boolean
  addFavorite: (id: string) => void
  removeFavorite: (id: string) => void
}

function FavoritePage({ favoriteIds, isFavorite, addFavorite, removeFavorite }: Props) {
  const favoriteComedians = comedians.filter((comedian) =>
    favoriteIds.includes(comedian.id)
  )

  return (
    <main>
      <h1>お気に入り</h1>
      <Link to="/">一覧に戻る</Link>
      {favoriteComedians.length === 0 ? (
        <p>お気に入りに登録された芸人はいません。</p>
      ) : (
        favoriteComedians.map((comedian) => (
          <ComedianCard
            key={comedian.id}
            comedian={comedian}
            isFavorite={isFavorite}
            addFavorite={addFavorite}
            removeFavorite={removeFavorite}
          />
        ))
      )}
    </main>
  )
}

export default FavoritePage
