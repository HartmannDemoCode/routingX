import { Outlet } from 'react-router'
import { useState, useEffect } from 'react'
import './App.css';
import Header from './components/header/Header';
import { getImages } from '../apiReader.js';

function App() {
  const [userName, setUserName] = useState("Holger")
  const [error, setError] = useState(null);


  return (
    <>
      <Header />
      <main className="app-content">
        <Outlet context={{userName, setUserName}}/>
      </main>
    </>
  )
}

export default App
