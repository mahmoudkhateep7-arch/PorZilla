import { createRoot } from 'react-dom/client'
import App from './app';
import './style.css'

import { BrowserRouter } from 'react-router-dom'
const div = document.getElementById("root");

if (div) {
  createRoot(div).render(
    <BrowserRouter>
      <App></App>

    </BrowserRouter>
  )
}