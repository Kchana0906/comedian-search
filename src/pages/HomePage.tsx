import { Link } from 'react-router-dom'
import { comedians } from '../data/comedians'
import ComedianCard from '../components/ComedianCard'

type Props = {
  isFavorite: (id: string) => boolean
  addFavorite: (id: string) => void
  removeFavorite: (id: string) => void
}

function HomePage({ isFavorite, addFavorite, removeFavorite }: Props) {
  return (
    <main>
      <h1>芸人一覧</h1>
      <Link to="/favorites">お気に入りを見る</Link>
      {comedians.map((comedian) => (
        <ComedianCard
          key={comedian.id}
          comedian={comedian}
          isFavorite={isFavorite}
          addFavorite={addFavorite}
          removeFavorite={removeFavorite}
        />
      ))}
    </main>
  )
}

export default HomePage
