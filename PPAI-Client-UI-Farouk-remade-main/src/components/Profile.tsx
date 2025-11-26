import React, { useState, useEffect } from "react";
import "./style/Profile.css";
import { useNavigate } from "react-router-dom";
import type { CSSProperties } from "react";

const Profile = () => {
  const navigate = useNavigate();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userId, setUserId] = useState("");
  const [token, setToken] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const user = JSON.parse(storedUser);

        if (user?.userId && user?.token) {
          setUserId(user.userId);
          setToken(user.token);
        }
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert("User not logged in");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New password and confirm password do not match");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_KEY_2}/update`,
        {
          method: "put",
          headers: {
            "Content-Type": "application/json",

            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            userId,
            oldPassword,
            newPassword,
            confirmPassword,
          }),
        }
      );

      const result = await response.json();

      if (result.success) {
        alert("Password updated successfully");

        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        alert(result.message || "Password update failed");
      }
    } catch (error) {
      console.error("Password update error:", error);
      alert("An error occurred while updating password");
    }
  };

  const handleDeleteAccount = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_KEY_3}/remove/${userId}`,
        {
          method: "Delete",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const result = await response.json();
      localStorage.removeItem("user");
      navigate("/");
    } catch (err) {
      console.log("error in deleting account", err.message);
    }
  };

  const formContainerStyle: CSSProperties  = {
    fontFamily: "Arial, sans-serif",
    maxWidth: "auto",
    padding: "20px",
    color: "#0a2342",
  };

  const subheadingStyle = {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "20px",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "5px",
    fontSize: "14px",
    color: "#666",
  };

  const inputStyle: CSSProperties = {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "16px",
    marginBottom: "20px",
    boxSizing: "border-box",
  };

  const buttonStyle = {
    width: "100%",
    padding: "15px",
    backgroundColor: "#0a2342",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
  };

  const requirementsContainerStyle = {
    marginTop: "40px",
    minWidth: "250px",
    marginRight: "40px",
  };

  const requirementStyle = {
    margin: "10px 0",
    fontSize: "14px",
  };

  const footerStyle = {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px",
    paddingTop: "20px",
    borderTop: "1px solid #eee",
  };

  const linkStyle = {
    color: "#0a2342",
    textDecoration: "none",
  };

  const deleteButtonStyle = {
    padding: "10px 15px",
    backgroundColor: "#ff0000",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };
  const modalOverlayStyle: CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  };

  const modalStyle = {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "10px",
    maxWidth: "500px",
    width: "90%",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
  };

  const cancelButtonStyle = {
    padding: "10px 15px",
    backgroundColor: "#ccc",
    color: "#333",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  };

  const confirmButtonStyle = {
    padding: "10px 15px",
    backgroundColor: "#d9534f",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  };

  return (
    <div style={formContainerStyle}>
      <h2 style={subheadingStyle} className="profile-heading">Change Password</h2>

      {/* Flex container for side-by-side layout */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: "40px" }}>
        {/* Left: Password Requirements */}
        {/* Right: Form */}
        <div style={{ flex: 1 }}>
          <form onSubmit={handleSubmit}>
            <div>
              <label style={labelStyle} htmlFor="oldPassword">
                Enter Old Password*
              </label>
              <input
                style={inputStyle}
                type="password"
                id="oldPassword"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={labelStyle} htmlFor="newPassword">
                Enter New Password*
              </label>
              <input
                style={inputStyle}
                type="password"
                id="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={labelStyle} htmlFor="confirmPassword">
                Confirm New Password*
              </label>
              <input
                style={inputStyle}
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button style={buttonStyle} type="submit">
              Change Password
            </button>
          </form>
        </div>
        {/* <div style={requirementsContainerStyle}>
          <h4 style={{ margin: "10px 0", fontSize: "16px" }}>
            Password must contain
          </h4>
          <p style={requirementStyle}>At least 1 Uppercase letter (A-Z)</p>
          <p style={requirementStyle}>At least 1 Number</p>
          <p style={requirementStyle}>At least 8 characters</p>
        </div> */}
      </div>
      {/* Footer */}
      <div style={footerStyle}>
        <div>
          {/* <a style={linkStyle} href="/TermsandConditionsPage">
            Terms and Conditions
          </a> */}
          <span style={{ margin: "0 0px" }}></span>
          <a style={linkStyle} href="/PrivacyPolicy">
            Privacy Policy
          </a>
        </div>

        {showDeleteModal && (
          <div style={modalOverlayStyle}>
            <div style={modalStyle}>
              <h3 style={{ marginBottom: "10px" }}>Confirm Account Deletion</h3>
              <p style={{ marginBottom: "20px" }}>
                Are you sure you want to delete your account? This action is
                permanent and will also cancel any active subscriptions.
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() => setShowDeleteModal(false)}
                  style={cancelButtonStyle}
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteAccount}
                  style={confirmButtonStyle}
                >
                  Yes, Delete My Account
                </button>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setShowDeleteModal(true)}
          style={deleteButtonStyle}
        >
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default Profile;
