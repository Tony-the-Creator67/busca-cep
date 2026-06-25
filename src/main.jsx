import React from 'react'
import ReactDOM from 'react-dom/client'

// BrowserRouter é o "gerente de rotas" da aplicação.
// Ele fica de olho na URL do navegador e decide qual página mostrar.
import { BrowserRouter } from 'react-router-dom'

import App from './App'

// O Bootstrap fornece os estilos prontos (botões, containers, etc.)
import 'bootstrap/dist/css/bootstrap.min.css'

// Envolvemos o <App /> com o <BrowserRouter> para que TODAS as páginas
// dentro da aplicação consigam usar as ferramentas de navegação do React Router.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
