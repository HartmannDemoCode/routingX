import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import { NotFound, ShowName, UpdateName, Details, Protected, AdminPage, ImageDetails } from './components/utils/Utils.jsx'
import  Login from './components/login/Login'
import DataViewer from './components/dataViewer/DataViewer.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="showname" element={<ShowName/>} />
          <Route path="updatename" element={<UpdateName/>} />
          <Route path="login" element={<Login/>} />
          <Route path="viewer" element={<DataViewer/>}/>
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
