import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@material-symbols/font-400/outlined.css'
import './index.css'
import { applyTheme } from './theme'
import App from './App.jsx'
import { getLocalDateKey } from './data/puzzles'
import { recordUnfinishedDay } from './utils/unfinishedDay'

applyTheme()
// Before the game can replace it, count yesterday's unfinished daily as a loss.
recordUnfinishedDay(getLocalDateKey())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
