import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "flex-end",
        padding: "20px",
      }}
    >
      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "24px",
          fontWeight: "bold",
          marginRight: "25px",
        }}
      >
        Home
      </Link>

      <Link
        to="/problems"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "24px",
          fontWeight: "bold",
          marginRight: "25px",
        }}
      >
        Problems
      </Link>

      <Link
        to="/add-problem"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        Add Problem
      </Link>
    </nav>
  );
}

export default Navbar;