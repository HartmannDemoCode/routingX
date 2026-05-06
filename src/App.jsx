import { Outlet } from 'react-router'
import { useState, useEffect } from 'react'
import './App.css';
import Header from './components/header/Header';
import { getImages } from '../apiReaderMock.js';

function App() {
  const [userName, setUserName] = useState("Holger")
  const [images, setImages] = useState([])
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getImages()
      .then(setImages)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="image-list__status">Loading…</p>
  if (error) return <p className="image-list__status image-list__status--error">{error}</p>


  return (
    <>
      <Header />
      <main className="app-content">
        <Outlet context={{userName, setUserName, images}}/>
      </main>
    </>
  )
}

export default App
