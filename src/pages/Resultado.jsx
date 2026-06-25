// useLocation → hook que lê informações sobre a rota atual,
//               incluindo os dados que vieram na "mochila" (state).
// useNavigate → hook para navegar entre páginas.
import { useLocation, useNavigate } from 'react-router-dom'
import { Button, Container, Card, Badge } from 'react-bootstrap'

function Resultado() {
  // useLocation retorna um objeto com detalhes da rota atual.
  // A propriedade "state" carrega os dados enviados pelo navigate() em Busca.jsx.
  const { state } = useLocation()
  const navigate = useNavigate()

  // Proteção: se alguém acessar /resultado diretamente (sem buscar),
  // state será null — redirecionamos para a tela inicial.
  if (!state) {
    return (
      <Container className="mt-5 text-center">
        <p>Nenhum endereço para exibir.</p>
        <Button onClick={() => navigate('/')}>Voltar para a busca</Button>
      </Container>
    )
  }

  return (
    <Container className="mt-5" style={{ maxWidth: 500 }}>
      <Card className="shadow-sm p-4">
        <div className="d-flex align-items-center gap-2 mb-3">
          <h3 className="mb-0">📍 Endereço Encontrado</h3>
          <Badge bg="success">CEP {state.cep}</Badge>
        </div>

        {/* Cada <p> exibe um campo do objeto retornado pela ViaCEP */}
        <p><b>Rua:</b> {state.logradouro || '—'}</p>
        <p><b>Bairro:</b> {state.bairro || '—'}</p>
        <p><b>Cidade / UF:</b> {state.localidade} / {state.uf}</p>
        <p><b>DDD:</b> {state.ddd}</p>

        {/* navigate('/') volta para a rota raiz → tela de busca */}
        <Button variant="secondary" onClick={() => navigate('/')}>
          ← Voltar e buscar outro CEP
        </Button>
      </Card>
    </Container>
  )
}

export default Resultado
