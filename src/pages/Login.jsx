import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Reset Error
    setEmailError("");
    setPasswordError("");
    setLoginError("");

    let valid = true;

    // Validasi Email
    if (email.trim() === "") {
      setEmailError("Email wajib diisi");
      valid = false;
    }

    // Validasi Password
    if (password.trim() === "") {
      setPasswordError("Password wajib diisi");
      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Password minimal 6 karakter");
      valid = false;
    }

    if (!valid) return;

    setLoading(true);

    setTimeout(() => {
      if (email === "admin@gmail.com" && password === "123456") {
        // Simpan data autentikasi
        localStorage.setItem("token", "movie-admin-token");
        localStorage.setItem("user", email);

        setLoading(false);
        // Pindah ke Dashboard
        navigate("/dashboard");
      } else {
        setLoginError("Email atau Password salah");
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          {/* Icon disesuaikan dengan skema hijau gelap Cinevora */}
          <div className="movie-icon">🎬</div>
          <h1>Cinevora</h1>
        </div>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Masukkan email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {emailError && (
              <small className="error">
                {emailError}
              </small>
            )}
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {passwordError && (
              <small className="error">
                {passwordError}
              </small>
            )}
          </div>

          {loginError && (
            <div className="login-error">
              {loginError}
            </div>
          )}

          <button
            className="login-btn"
            disabled={loading}
          >
            {loading ? (
              <div className="spinner-loader"></div>
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;