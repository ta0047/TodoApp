import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Bounce, Flip, ToastContainer } from 'react-toastify'
import { AuthContextApi } from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
    <>
        <AuthContextApi>
            <ToastContainer
                position='top-center'
                theme='dark'
                autoClose={2000}
                transition={Flip}
            />
            <App />
        </AuthContextApi>
    </>
)
