import { StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import './GlobalStyles/index.scss'
import './GlobalStyles/variables.css'
import CoreLayout from "./Pages/CoreLayout.tsx";

// TODO: Convert to .tsx file
createRoot(document.getElementById('root')).render(
  <StrictMode>
      <CoreLayout />
  </StrictMode>,
)
