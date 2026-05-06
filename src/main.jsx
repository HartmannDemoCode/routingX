import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import { NotFound, ShowName, UpdateName, Details, Protected, AdminPage, ImageDetails } from './components/utils/Utils.jsx'
import './index.css'
import App from './App.jsx'
import ImageList from './components/imageList/ImageList.jsx'
import Login from './components/login/Login.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="login" element={<Login />} />
          <Route path="imagelist" element={<ImageList />} />
            <Route path="imagelist/:id" element={<ImageDetails/>} />
          <Route path="showname" element={<ShowName/>} />
          <Route path="updatename" element={<UpdateName/>} />
          <Route path="reader">
            <Route path=":id" element={<Details/>} />
          </Route>
          <Route path="admin" element={<Protected user={{username:"Holger", role:'user'}}>
            <AdminPage/>
          </Protected>} />
d
          <Route path="*" element={<NotFound/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
