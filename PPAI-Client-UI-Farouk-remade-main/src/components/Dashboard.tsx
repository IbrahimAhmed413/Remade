import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Logo from "../assets/ppai-logo.jpg";
import overviewimg from "../assets/Frame 9116.svg";
import FileStorageimg from "../assets/filestorageimg.png";
import Pricingimg from "../assets/Framepricing.svg";
import GeneratePaperimg from "../assets/Frame.svg";
import assignmentimg from "../assets/ClockCounterClockwise.svg";
import Vector from "../assets/logouticon.png";
import profileimg from "../assets/User.svg";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("user");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const cards = [
    { img: overviewimg, title: "Overview", route: "/overview" },
    { img: GeneratePaperimg, title: "Generate Paper", route: "/GeneratePaper" },
    { img: assignmentimg, title: "Paper History", route: "/PaperHistory" },
    { img: FileStorageimg, title: "Resources", route: "/ResourcePage" },
    { img: Pricingimg, title: "Pricing", route: "/Subscription" },
    { img: profileimg, title: "My Profile", route: "/Profile" },
  ];

  return (
    <>
      {isMobile && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 20px",
            backgroundColor: "#002645",
            color: "white",
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            zIndex: 1000,
            boxSizing: "border-box",
          }}
        >
          <img src={Logo} alt="Logo" style={{ width: "100px" }} />
          <div
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ cursor: "pointer", fontSize: "24px" }}
          >
            &#9776;
          </div>
        </div>
      )}

      {(!isMobile || isMobileMenuOpen) && (
        <div
          style={{
            position: isMobile ? "fixed" : "relative",
            top: isMobile ? "60px" : 0,
            left: 0,
            height: isMobile ? "calc(100vh - 60px)" : "200vh",
            // minHeight: isMobile ? "calc(100vh - 60px)" : "100vh",
            width: isMobile ? "280px" : "280px",
            overflowY: "auto",
            backgroundColor: "#002645",
            boxSizing: "border-box",
            zIndex: 1000,
            padding: "0px",
            paddingTop: isMobile ? "20px" : "0px",
            display: isMobile && !isMobileMenuOpen ? "none" : "flex",
            flexDirection: "column",
          }}
        >
          {!isMobile && (
            <img
              src={Logo}
              alt="Logo"
              style={{
                display: "block",
                margin: "10px 10px",
                paddingTop: "10px",
                width: "150px",
              }}
            />
          )}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              padding: "0 20px",
              flex: "1",
            }}
          >
            {cards.map((card, index) => {
              const isActive = location.pathname === card.route;

              return (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "15px",
                    padding: "10px",
                    color: isActive ? "#002645" : "white",
                    backgroundColor: isActive ? "white" : "#002645",
                    cursor: "pointer",
                    transition: "transform 0.2s",
                    borderRadius: "8px",
                    transform: isActive ? "scale(1.05)" : "scale(1)",
                  }}
                  onClick={() => {
                    navigate(card.route);
                    if (isMobile) setIsMobileMenuOpen(false); // Close menu on item click
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                    e.currentTarget.style.backgroundColor = "white";
                    e.currentTarget.style.color = "#002645";
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.backgroundColor = "#002645";
                      e.currentTarget.style.color = "white";
                    }
                  }}
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    style={{
                      width: 20,
                      height: 20,
                      objectFit: "contain",
                      backgroundColor: isActive ? "#FFFFF" : "#002645",
                      borderRadius: "4px",
                    }}
                  />
                  <h2
                    style={{
                      fontSize: "16px",
                      fontWeight: "400",
                      fontFamily: "Poppins, sans-serif",
                      margin: 0,
                    }}
                  >
                    {card.title}
                  </h2>
                </div>
              );
            })}

            <div
              style={{
                padding: "20px",
                paddingTop: "0px",
              }}
            >
              <button
                onClick={() => {
                  localStorage.removeItem("user");
                  navigate("/");
                }}
                style={{
                  padding: "12px 20px",
                  backgroundColor: "#FE1717",
                  color: "white",
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: "400",
                  fontSize: "16px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  width: "100%",
                  textAlign: "left",
                  display: "flex",
                  alignSelf: "center",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "#0059b3";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "#FE1717";
                }}
              >
                <div
                  style={{
                    alignContent: "center",
                    alignItems: "center",
                    alignSelf: "center",
                    display: "flex",
                    marginRight: "4px",
                  }}
                >
                  <img src={Vector} alt="Logout" height="15px" />
                </div>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Dashboard;
