import { createContext, useContext, useState } from 'react';
import { Link, Route, Routes, useNavigate } from 'react-router-dom';

// 1. Context dey outside, top level
const AuthContext = createContext(null);

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header
      style={{
        padding: "1rem 1.5rem",
        marginBottom: "1rem",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
      </nav>
      <div>
        {user ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </header>
  );
}

function HomePage() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: "0.15rem" }}>
      <h1>Home</h1>
      {user ? (
        <p>Welcome Back, {user}!😊</p>
      ) : (
        <p>You are not logged in😒. Go to the login page to sign in.😟</p>
      )}
    </div>
  );
}

function ProfilePage() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: "0.1rem" }}>
      <h1>Profile</h1>
      <p>Name: {user || "Not logged in"}</p>
      <p>Here you could show more user info from the context</p>
    </div>
  );
}

function LoginPage() {
  const [name, setName] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    login(name.trim());
    navigate("/");
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
        <label>
          Name:
          <input
            type="text"
            placeholder="Type your name....."
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginLeft: "0.5rem" }}
          />
        </label>
        <button type="submit" style={{ marginLeft: "0.5rem" }}>
          Login
        </button>
      </form>
    </div>
  );
}

// 2. Only App keep the user state
function App() {
  const [user, setUser] = useState("");

  const login = (name) => setUser(name);
  const logout = () => setUser("");

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<h1>PAGE NOT FOUND</h1>} />
      </Routes>
    </AuthContext.Provider>
  );
}

export default App;