import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { configureStore } from '@reduxjs/toolkit'
import productSlice from './slices/ProductSlice.jsx'
import { Provider } from 'react-redux'

const store = configureStore({
  reducer: {
    products: productSlice.reducer
  }
})

createRoot(document.getElementById('root')).render(
  <Provider store={ store } >
    <StrictMode>
      <App />
    </StrictMode>
  </Provider>,
)
