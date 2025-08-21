import Tabuleiro from "./components/Tabuleiro"

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#ffffffff",
        flexDirection: "column",
        border: "20px solid purple", // 🔥 borda grossa ao redor da tela
        boxSizing: "border-box"
      }}
    >
      <h1 style={{ marginBottom: "20px", color: "black" }}>
        Tabuleiro Vermelho
      </h1>
      <Tabuleiro linhas={6} colunas={6} />
    </div>
  )
}

export default App
