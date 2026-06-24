import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to Code Practice Platform</h1>
      <p>Practice coding problems and improve your programming skills.</p>

      <Link to="/problems">
        <button
          style={{
            padding: "10px 20px",
            fontSize: "18px",
            marginTop: "20px",
            cursor: "pointer",
          }}
        >
          Start Practicing
        </button>
      </Link>
    </div>
  );
}

export default Home;