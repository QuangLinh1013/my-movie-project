import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Route } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from "./components/dark mode/theme-provider.jsx";
import { AuthProvider } from './components/admin/sigin/AuthContext.jsx';
import { GoogleOAuthProvider } from '@react-oauth/google';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    
      <BrowserRouter>
        <ThemeProvider defaultTheme={"dark"}>
          < AuthProvider>
        <GoogleOAuthProvider clientId="303111209432-8t2lh1brm978kbpj8fftp4cvhqfdpnj3.apps.googleusercontent.com">
        <App />
        </GoogleOAuthProvider>
        </ AuthProvider>
        </ThemeProvider>
     </BrowserRouter>
  </StrictMode>,
)
