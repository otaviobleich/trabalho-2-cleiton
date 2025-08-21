import Quadrado from "./Quadrado"

function Linha({ quantidade }) {
  const quadrados = Array.from({ length: quantidade })

  return (
    <div style={{ display: "flex" }}>
      {quadrados.map((_, index) => (
        <Quadrado key={index} />
      ))}
    </div>
  )
}

export default Linha
