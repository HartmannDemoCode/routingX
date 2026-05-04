import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import App from './App.jsx'
import ImageList from './components/imageList/ImageList.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="imagelist" element={<ImageList />} />
          <Route path="item-2" element={<h2>Item 2</h2>} />
          <Route path="item-3" element={<h2>Item 3</h2>} />
          <Route path="item-4" element={<h2>Item 4</h2>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
