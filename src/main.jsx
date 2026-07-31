import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './contextShareAPI/ContextShare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId="778154474149-t7l1itftppc8b8qg10ttetl1bok02bd2.apps.googleusercontent.com">
       
        <ContextShare>
           <App />
        </ContextShare>
       
      </GoogleOAuthProvider>

      </BrowserRouter>
    
  </StrictMode>,
)
