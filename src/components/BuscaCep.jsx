// forwardRef permite que o componente pai (Busca.jsx) acesse funções
// internas deste componente através de uma "ref" (referência direta).
import { useState, forwardRef, useImperativeHandle } from 'react'
import { Form, Alert, Spinner } from 'react-bootstrap'

// forwardRef recebe dois parâmetros: props (dados passados pelo pai)
// e ref (a referência que o pai vai usar para chamar buscarEndereco)
const BuscaCep = forwardRef(function BuscaCep({ onEnderecoEncontrado }, ref) {
  const [cep, setCep] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  // useImperativeHandle define quais funções o componente pai pode chamar
  // via ref. Aqui, o pai pode chamar: buscaCepRef.current.buscarEndereco()
  useImperativeHandle(ref, () => ({
    buscarEndereco,
  }))

  async function buscarEndereco() {
    // Limpa erro anterior antes de nova tentativa
    setErro('')

    // Valida: CEP deve ter exatamente 8 dígitos numéricos
    const cepLimpo = cep.replace(/\D/g, '') // remove qualquer não-número
    if (cepLimpo.length !== 8) {
      setErro('Digite um CEP válido com 8 números.')
      return
    }

    setCarregando(true)

    try {
      // Faz a requisição HTTP GET para a API pública ViaCEP
      const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
      const dados = await resposta.json()

      // A ViaCEP retorna { erro: true } quando o CEP não existe
      if (dados.erro) {
        setErro('CEP não encontrado. Verifique e tente novamente.')
        return
      }

      // Chama o callback passado pelo pai com o endereço encontrado.
      // O pai (Busca.jsx) vai usar esses dados para navegar para /resultado.
      onEnderecoEncontrado(dados)
    } catch {
      setErro('Falha na conexão. Verifique sua internet e tente novamente.')
    } finally {
      // Sempre desliga o loading, independente de sucesso ou erro
      setCarregando(false)
    }
  }

  return (
    <div>
      <h2 className="mb-3">🔍 Busca de CEP</h2>

      <Form.Group className="mb-3" style={{ maxWidth: 300 }}>
        <Form.Label>Digite o CEP</Form.Label>
        <Form.Control
          type="text"
          placeholder="Ex: 01310-100"
          maxLength={9}
          value={cep}
          // Atualiza o estado a cada tecla digitada
          onChange={(e) => setCep(e.target.value)}
          // Permite buscar apertando Enter, sem precisar clicar no botão
          onKeyDown={(e) => e.key === 'Enter' && buscarEndereco()}
        />
      </Form.Group>

      {/* Mostra o spinner enquanto aguarda a resposta da API */}
      {carregando && (
        <div className="d-flex align-items-center gap-2 mb-2">
          <Spinner animation="border" size="sm" />
          <span>Buscando...</span>
        </div>
      )}

      {/* Mostra a mensagem de erro somente quando houver uma */}
      {erro && <Alert variant="danger">{erro}</Alert>}
    </div>
  )
})

export default BuscaCep
