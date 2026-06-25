// Routes = o "quadro de avisos" que lista todas as rotas disponíveis
// Route  = cada linha desse quadro: "se a URL for X, mostre o componente Y"
import { Routes, Route } from 'react-router-dom'

import Busca from './pages/Busca'
import Resultado from './pages/Resultado'

function App() {
  return (
    <Routes>
      {/* Rota raiz ("/") → tela de busca com o formulário de CEP */}
      <Route path="/" element={<Busca />} />

      {/* Rota "/resultado" → tela que exibe o endereço encontrado */}
      {/* Só é acessada depois que o usuário buscar um CEP válido */}
      <Route path="/resultado" element={<Resultado />} />
    </Routes>
  )
}

export default App
