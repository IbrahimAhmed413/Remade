import React from "react";
import UpwardsLogo from "../assets/ppai-logo.jpg";
import Vector from "../assets/Vector.png";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

const Register = () => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = React.useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [token, setToken] = useState("");

  const [fieldErrors, setFieldErrors] = useState({
    name: false,
    email: false,
    password: false,
  });

  const handleRegistration = async () => {
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill out all fields.");
      return;
    }
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    
    if (!passwordRegex.test(password)) {
      setError(
        "Password must be at least 8 characters long and include at least one letter and one number."
      );
      return;
    }
    if(password != confirmPassword){
      setError("Passwords do not match.");
      return;
    }
    const userData = {
      name,
      email,
      password,
      role,
    };
    localStorage.setItem("pendingRegistration", JSON.stringify(userData));
    navigate("/TermsandConditionsPage");
  };

  return (
    <>
      <style>{`
  @media (max-width: 768px) {
    .right-container {
      display: none !important;
    }

    .left-container {
      width: 90% !important;
      display: flex !important;
      margin-left:1.5% !important;
      justify-content: center !important;
      align-items: center !important;
    }
  }
`}</style>

      <div className="container"></div>
      <div style={styles.container}>
        {/* Left Side - Login Card */}
        <div style={styles.leftContainer} className="left-container">
          <div style={styles.card}>
            <img src={UpwardsLogo} alt="logo" style={styles.logo} />

            <div style={styles.title}>WELCOME👋🏻</div>
            <div style={styles.subtitle}>Create your Account</div>

            <div style={styles.orLine}></div>

            <form style={styles.form}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Name"
                style={{
                  ...styles.input,
                  border: fieldErrors.name ? "1px solid red" : "none",
                }}
              />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                style={{
                  ...styles.input,
                  border: fieldErrors.name ? "1px solid red" : "none",
                }}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                style={{
                  ...styles.input,
                  border: fieldErrors.name ? "1px solid red" : "none",
                }}
              />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="ConfirmPassword"
                style={{
                  ...styles.input,
                  border: fieldErrors.name ? "1px solid red" : "none",
                }}
              />
              {error && (
                <div style={{ marginTop: 5, color: "red", fontSize: "13px" }}>
                  {error}
                </div>
              )}

              <button
                type="button"
                onClick={handleRegistration}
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
              Already have an account?{" "}
              <Link style={{ color: "#00B5FF" }} to="/Login">
                Login Now
              </Link>
            </p>
            <p style={styles.note}>
              By continuing, you agree to Past Paper AI’s Terms of Service
            </p>
          </div>
        </div>

        {/* Right Side - Vector Image */}
        <div style={styles.rightContainer} className="right-container">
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
    width: "100%",
    height: "100vh",
    backgroundColor: "#002645",
  },
  leftContainer: {
    width: "100%",
    marginLeft: "0%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    //  width: "100%",
    maxWidth: "100%",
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
  socialContainer: {
    display: "flex",
    gap: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    background: "white",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    width: 20,
    height: 20,
  },
  orLine: {
    fontFamily: "Poppins",
    fontSize: "12px",
    color: "#FFFFFF",
  },
  form: {
    width: "100%",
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

export default Register;
