function Quadrado({ cor = "purple", tamanho = 80 }) {
  return (
    <div
      style={{
        width: tamanho,
        height: tamanho,
        backgroundColor: cor,
        margin: "4px"
      }}
    />
  )
}

export default Quadrado
