import { Outlet } from 'react-router'
import { useState, useEffect } from 'react'
import './App.css';
import Header from './components/header/Header';
import { getImages } from '../apiReader.js';
import Login from './components/login/Login'

function App() {
  const [userName, setUserName] = useState("Holger")
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState({username:''});

  useEffect(() => {
    getImages()
      .then(setImages)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="image-list__status">Loading…</p>
  if (error) return <p className="image-list__status image-list__status--error">{error}</p>


  // TODO: add ImageDetails page and route and link to it from ImageList items
  // TODO: add 404 page and route
  // TODO: add a Protected page and route that requires "authentication" (can be just a boolean flag in state) to access
  return (
    <>
      <Header user={user}/>
      <main className="app-content">
        <Outlet context={{userName, setUserName, images, setUser}}/>
      </main>
    </>
  )
}

export default App
