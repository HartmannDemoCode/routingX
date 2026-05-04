import { Outlet } from 'react-router'
import './App.css'
import Header from './components/header/Header'

function App() {
  // TODO: add ImageDetails page and route and link to it from ImageList items
  // TODO: add 404 page and route
  // TODO: add a Protected page and route that requires "authentication" (can be just a boolean flag in state) to access
  return (
    <>
      <Header />
      <main className="app-content">
        <Outlet />
      </main>
    </>
  )
}

export default App
