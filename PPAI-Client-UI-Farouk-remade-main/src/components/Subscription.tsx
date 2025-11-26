import { TiTick } from "react-icons/ti";
import React, { useState, useEffect } from "react";

import "./style/Subcriptions.css";
import img from "../assets/Paymentimagess.png";

const Subscriptions = () => {
  const [showSimplePlans, setShowSimplePlans] = useState(true);
  const [userId, setUserId] = useState("");
  const [token, setToken] = useState("");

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

  const handleSimplePlanClick = () => setShowSimplePlans(true);
  const handleHighValuePlanClick = () => setShowSimplePlans(false);

  const handlePlanPurchase = async (plan) => {
    const data = { plan, userId };
    try {
      const response = await fetch(`${process.env.REACT_APP_API_KEY_3}/subscribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log("Subscription success:", result);
      if (!result.url) {
        alert("Something went wrong. Please try again.");
      } else {
        window.open(result.url, "_blank");
      }
    } catch (error) {
      console.error("Error purchasing plan:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="subscription-container">
      <div className="subscription-header">
        <button
          className={`tab-button ${showSimplePlans ? "active" : ""}`}
          onClick={handleSimplePlanClick}
        >
          Simple Plan
        </button>
        <button
          className={`tab-button ${!showSimplePlans ? "active" : ""}`}
          onClick={handleHighValuePlanClick}
        >
          High Value Plans
        </button>
      </div>

      <div className="plans-wrapper">
        {showSimplePlans ? (
          <>
            {[
              {
                type: "Basic",
                price: "£14.99",
                description: "Per month for 5 papers\nAny Subject",
                benefits: [
                  "Perfect for getting started affordably.",
                  "For the last minute push to get your A*",
                ],
                highlight: false,
              },
              {
                type: "Standard",
                price: "£24.99",
                description: "Per month for 10 papers\nAny Subject",
                benefits: [
                  "Ideal values for families committed to steady improvement",
                  "Ensure you have enough practice to get your dream grades !",
                ],
                highlight: true,
              },
              {
                type: "Premium",
                price: "£34.99",
                description: "Per month for 25 papers\nAny Subject",
                benefits: [
                  "Best for learners who need fast growth",
                  "Enough practice to walk into the exam confident you'll be at your aspirational university next September.",
                ],
                highlight: false,
              },
            ].map((plan, index) => (
              <div 
                key={index}
                className={`plan-box ${plan.highlight ? "highlight" : ""}`}
              >
                <div >
                  <div className={`badge ${plan.highlight ? "highlight" : ""}`}>{plan.type}</div>
                  <hr className="divider" />
                  <div className={`price ${plan.highlight ? "light-text" : "dark-text"}`}>{plan.price}</div>
                  <div className={`subtext ${plan.highlight ? "light-text" : "black-text"}`}>
                    {plan.description.split("\n").map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                  <hr className="divider" />
                  <ul className={`benefits ${plan.highlight ? "light-text" : "dark-text"}`}>
                    {plan.benefits.map((benefit, i) => (
                      <li className="benefit-item" key={i}>
                        <TiTick
                          className={`tick-icon ${plan.highlight ? "light" : "dark"}`}
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  className={`buy-button ${plan.highlight ? "highlight" : ""}`}
                  onClick={() => handlePlanPurchase(plan.type.toLowerCase())}
                >
                  Buy Now
                </button>
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="plan-box">
              <div>
                <div className="badge">Tutor</div>
                <hr className="divider" />
                <div className="price">£79.99</div>
                <div className="subtext">
                  Per month for 5 Children <br /> and 50 papers per child
                </div>
                <hr className="divider" />
                <ul className="benefits">
                  <li className="benefit-item">
                    <TiTick className="tick-icon dark" />
                    <span>The easiest way to generate resources for your students.</span>
                  </li>
                  <li className="benefit-item">
                    <TiTick className="tick-icon dark" />
                    <span>Save yourself hours of time building homework resources</span>
                  </li>
                </ul>
              </div>
              <button className="buy-button">Buy Now</button>
            </div>

            <div className="plan-box highlight">
              <div>
                <div className="badge highlight">Custom</div>
                <hr className="divider" />
                <div className="price light-text">Talk to Us</div>
                <div className="subtext light-text">
                  Per month for a full <br /> year group
                </div>
                <hr className="divider" />
              </div>
              <button className="buy-button highlight">Let's Talk</button>
            </div>
          </>
        )}
      </div>

      <div  className="ft">
        <p >Payment Methods</p>
        <div className="payment-icons">
          <img src={img} alt="Payment Methods" />
        </div>
        <p className="payment-note">
          We accept Visa, American Express, Mastercard.
        </p>
      </div>
    </div>
  );
};

export default Subscriptions;
