export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b16",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "30px 20px"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h1 style={{color: "#8b5cf6"}}>Mercy Social</h1>
        <button style={{
          background: "#8b5cf6",
          color: "white",
          border: "none",
          padding: "12px 18px",
          borderRadius: "20px"
        }}>Sign In</button>
      </header>

      <section style={{
        textAlign: "center",
        marginTop: "100px"
      }}>
        <h2 style={{fontSize: "42px"}}>
          Your World. Your Videos.
        </h2>
        <p style={{color: "#b8b8c8", fontSize: "18px"}}>
          Discover creators. Share your moments. Connect with the world.
        </p>
        <button style={{
          background: "#8b5cf6",
          color: "white",
          border: "none",
          padding: "16px 30px",
          borderRadius: "30px",
          fontSize: "16px",
          marginTop: "20px"
        }}>Join Mercy Social</button>
      </section>

      <section style={{
        margin: "80px auto",
        maxWidth: "600px",
        background: "#171b2c",
        padding: "30px",
        borderRadius: "20px",
        textAlign: "center"
      }}>
        <h2>Welcome to Mercy Social</h2>
        <p style={{color: "#b8b8c8"}}>
          A global community for short videos, creativity and entertainment.
        </p>
      </section>
    </main>
  );
}
