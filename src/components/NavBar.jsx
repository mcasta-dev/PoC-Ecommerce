import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
        <img src="" alt="" />
          ReactMarket
        </Link>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/checkout">Carrinho</Link>
        </div>
        <div className="navbar-auth">
          {!user ? (
            <div className="navbar-auth-links">
              <Link to="/auth" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/auth" className="btn btn-primary">
                Cadastrar
              </Link>
            </div>
          ) : (
            <div className="navbar-user">
              {" "}
              <span className="navbar-greeting">Olá, {user.email}</span>
              <button className="btn btn-secondary" onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
