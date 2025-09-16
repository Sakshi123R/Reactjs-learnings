import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import CartData from './context/CartData.jsx'
import store from './store/store.jsx'
import { Provider } from 'react-redux'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <CartData>
       <App />
    </CartData>
    </Provider>
     </StrictMode>,
)
