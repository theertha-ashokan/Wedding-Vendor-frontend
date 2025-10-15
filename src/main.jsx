import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
   <GoogleOAuthProvider clientId='895764022277-uolk24rjefvl0sbofibs81gf3d5mm0pm.apps.googleusercontent.com'>
      <App />
      </GoogleOAuthProvider>
    </BrowserRouter>
   
  </StrictMode>,
)
