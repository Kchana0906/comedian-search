import { BrowserRouter, Routes, Route } from 'react-router-dom'
import useFavorites from './hooks/useFavorites'
import HomePage from './pages/HomePage'
import DetailPage from './pages/DetailPage'
import FavoritePage from './pages/FavoritePage'
import RegisterPage from './pages/RegisterPage'

function App() {
  const { favoriteIds, addFavorite, removeFavorite, isFavorite } = useFavorites()

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              isFavorite={isFavorite}
              addFavorite={addFavorite}
              removeFavorite={removeFavorite}
            />
          }
        />
        <Route path="/comedian/:id" element={<DetailPage />} />
        <Route
          path="/favorites"
          element={
            <FavoritePage
              favoriteIds={favoriteIds}
              isFavorite={isFavorite}
              addFavorite={addFavorite}
              removeFavorite={removeFavorite}
            />
          }
        />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
