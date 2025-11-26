import React from "react";
import UpwardsLogo from "../assets/ppai-logo.jpg";
import Vector from "../assets/vector.png";
import { Link, useNavigate } from "react-router-dom";
import type { CSSProperties } from "react";
 const apiUrl = import.meta.env.VITE_API_KEY_2;

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
 
console.log(apiUrl)
  const handleLogin = async () => {
    try {
      const response = await fetch(`${apiUrl}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.isActive) {
          const userInfo = {
            userId: data._id,
            name: data.name,
            email: data.email,
            token: data.jwtToken,
          };

          localStorage.setItem("user", JSON.stringify(userInfo));
          navigate("/Subscription");
        } else {
          setError("Your account is inactive. Please contact support.");
        }
      } else {
        setError("Invalid credentials.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Failed to connect to the server");
    }
  };

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .vector-container {
            display: none !important;
          }
          .container {
            flex-direction: column !important;
          }
          .left-container {
            margin-top: 20px !important;
            width: 90% !important;
            display:flex !important;
            align-items: center !important;
            justify-content:center !important;
            // margin-left:2%
          }
        }
      `}</style>

      <div style={styles.container} className="container">
        <div style={styles.leftContainer} className="left-container">
          <div style={styles.card}>
            <img src={UpwardsLogo} alt="logo" style={styles.logo} />
            {/* rightside */}
            <div style={styles.title}>WELCOME 👋🏻</div>
            <div style={styles.subtitle}>Continue to your Account</div>

            <form style={styles.form}>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                style={styles.input}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                style={styles.input}
              />

              {error && (
                <div style={{ marginTop: 5, color: "red", fontSize: "13px" }}>
                  {error}
                </div>
              )}

              <button
                type="button"
                onClick={handleLogin}
                style={styles.button}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#009FD9")
                }
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#00B5FF")}
              >
                Continue
              </button>
            </form>

            <p style={styles.note}>
              Are you a newbie?{" "}
              <Link style={{ color: "#00B5FF" }} to="/register">
                Register Now
              </Link>
            </p>
            <p style={styles.note}>
              By continuing, you agree to Past Paper AI’s Terms of Service
            </p>
          </div>
        </div>

        {/* Right Side - Vector Image */}
        <div className="vector-container" style={styles.rightContainer}>
          <img src={Vector} alt="Vector" style={styles.vectorImage} />
        </div>
      </div>
    </>
  );
};

const styles: { [key: string]: CSSProperties } = {
  container: {
    display: "flex",
    flexDirection: "row",
    width: "100vw",
    minWidth: "100%",
    height: "100vh",
    backgroundColor: "#002645",
  },
  leftContainer: {
    width: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    // width: "90%",
    maxWidth: "360px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: 14,
  },
  logo: {
    width: 160,
    height: 80,
  },
  title: {
    fontFamily: "Poppins, sans-serif",
    fontSize: 18,
    fontWeight: 500,
    color: "#FFFFFF",
  },
  subtitle: {
    fontFamily: "Poppins, sans-serif",
    fontSize: 16,
    fontWeight: 400,
    color: "#FFFFFF",
  },
  form: {
    width: "90%",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginTop: 10,
  },
  input: {
    width: "107%",
    height: 40,
    padding: "8px 12px",
    borderRadius: 6,
    background: "white",
    color: "#333",
    fontSize: 14,
    border: "none",
  },
  button: {
    height: 40,
    borderRadius: 6,
    width: "107%",
    border: "none",
    fontSize: 15,
    backgroundColor: "#00B5FF",
    color: "white",
    cursor: "pointer",
    marginTop: 10,
  },
  note: {
    fontFamily: "Poppins",
    fontWeight: "400",
    fontSize: "12px",
    color: "#FFFFFF",
    marginTop: 8,
  },
  rightContainer: {
    width: "50%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  vectorImage: {
    width: "80%",
    height: "80%",
    objectFit: "contain",
  },
};

export default Login;
