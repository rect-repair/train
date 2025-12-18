import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// This is the entry point of your React app
// ReactDOM creates a "root" and renders your App component into it
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
