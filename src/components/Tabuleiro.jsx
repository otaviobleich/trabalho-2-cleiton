import Linha from "./Linha"

function Tabuleiro({ linhas = 6, colunas = 6 }) {
  const linhasArray = Array.from({ length: linhas })

  return (
    <div>
      {linhasArray.map((_, index) => (
        <Linha key={index} quantidade={colunas} />
      ))}
    </div>
  )
}

export default Tabuleiro
