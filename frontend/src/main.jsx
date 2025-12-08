import React from 'react'
import ReactDOM from 'react-dom/client'
// Router is provided by `App.jsx`; avoid wrapping App with another Router
import App from './App.jsx'
import ErrorBoundary from './ErrorBoundary'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)