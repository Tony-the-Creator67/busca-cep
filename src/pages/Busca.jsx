import { useRef } from 'react'

// useNavigate → hook que dá acesso à função de navegação.
// É como um "controle remoto" para trocar de página sem recarregar o site.
import { useNavigate } from 'react-router-dom'

import { Button, Container, Card } from 'react-bootstrap'
import BuscaCep from '../components/BuscaCep'

function Busca() {
  // useRef cria uma referência ao componente BuscaCep.
  // Com ela, o botão daqui consegue chamar a função buscarEndereco()
  // que está DENTRO do componente filho — como um controle remoto.
  const buscaCepRef = useRef()

  // navigate é a função que troca de rota/página.
  // navigate('/resultado') leva o usuário para a tela de resultado.
  const navigate = useNavigate()

  // Esta função é chamada pelo BuscaCep quando ele encontra um endereço.
  // Recebe o objeto "endereco" e passa ele junto com a navegação.
  function handleEnderecoEncontrado(endereco) {
    // O segundo argumento { state: endereco } é como uma "mochila":
    // carrega os dados do endereço para a próxima tela sem colocar na URL.
    navigate('/resultado', { state: endereco })
  }

  return (
    <Container className="mt-5" style={{ maxWidth: 500 }}>
      <Card className="shadow-sm p-4">
        {/* Passa a ref e o callback para o componente filho */}
        <BuscaCep
          ref={buscaCepRef}
          onEnderecoEncontrado={handleEnderecoEncontrado}
        />

        <Button
          variant="primary"
          className="mt-2"
          // Ao clicar, usa a ref para chamar buscarEndereco() no componente filho
          onClick={() => buscaCepRef.current.buscarEndereco()}
        >
          Buscar CEP
        </Button>
      </Card>
    </Container>
  )
}

export default Busca
