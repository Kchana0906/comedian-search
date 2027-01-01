import { useState } from 'react'
import { Link } from 'react-router-dom'
import { comedians, MAJOR_GENRES, type MajorGenre } from '../data/comedians'
import ComedianCard from '../components/ComedianCard'

type FilterOption = 'すべて' | MajorGenre

const FILTER_OPTIONS: FilterOption[] = ['すべて', ...MAJOR_GENRES]

type Props = {
  favoriteIds: string[]
  isFavorite: (id: string) => boolean
  addFavorite: (id: string) => void
  removeFavorite: (id: string) => void
}

function FavoritePage({ favoriteIds, isFavorite, addFavorite, removeFavorite }: Props) {
  const [selectedGenre, setSelectedGenre] = useState<FilterOption>('すべて')

  const favoriteComedians = comedians.filter((comedian) => {
    if (!favoriteIds.includes(comedian.id)) {
      return false
    }
    if (selectedGenre === 'すべて') {
      return true
    }
    return comedian.genres.some((genre) => genre.major === selectedGenre)
  })

  return (
    <main>
      <h1>お気に入り</h1>
      <Link to="/">一覧に戻る</Link>
      <div>
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option}
            onClick={() => setSelectedGenre(option)}
            disabled={selectedGenre === option}
          >
            {option}
          </button>
        ))}
      </div>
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
