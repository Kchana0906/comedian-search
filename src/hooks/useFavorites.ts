import { useState } from 'react'

const STORAGE_KEY = 'favorites'

function loadFavorites(): string[] {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === null) {
    return []
  }
  return JSON.parse(saved) as string[]
}

function saveFavorites(ids: string[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}

function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(loadFavorites)

  function addFavorite(id: string): void {
    const next = [...favoriteIds, id]
    setFavoriteIds(next)
    saveFavorites(next)
  }

  function removeFavorite(id: string): void {
    const next = favoriteIds.filter((favId) => favId !== id)
    setFavoriteIds(next)
    saveFavorites(next)
  }

  function isFavorite(id: string): boolean {
    return favoriteIds.includes(id)
  }

  return { favoriteIds, addFavorite, removeFavorite, isFavorite }
}

export default useFavorites
