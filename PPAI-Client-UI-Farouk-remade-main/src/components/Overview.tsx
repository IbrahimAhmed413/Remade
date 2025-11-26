import React from "react";
import grpimg from "../Asssets/Group.png";
import commingsoon from "../assets/commmingsoon.png";
import mskgrp from "../assets/Maskgroup.png";
import bg from "../assets/BG1.svg";
import msgimg from "../Asssets/msgimg.png";
import type { CSSProperties } from "react";
const Overview = () => {
  const styles: { [key: string]: CSSProperties } = {
    container: {
      display: "flex",
      flexDirection: "row",
      gap: "16px",
      fontFamily: "Arial, sans-serif",
      maxWidth: "1000px",
      margin: "0 auto",
    },
    card: {
      backgroundColor: "#D1EBFF",
      borderRadius: "12px",
      padding: "24px",
      position: "relative",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    },
    header: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#1a365d",
      marginBottom: "16px",
    },
    helpIcon: {
      position: "absolute",
      top: "24px",
      right: "24px",
      display: "flex",
      alignItems: "flex-start",
    },
    chatIcon: {
      backgroundColor: "#10b981",
      borderRadius: "8px",
      padding: "8px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    questionMark: {
      backgroundColor: "#ef4444",
      color: "white",
      borderRadius: "50%",
      width: "24px",
      height: "24px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontWeight: "bold",
      marginTop: "-8px",
      marginLeft: "-8px",
      fontSize: "14px",
    },
    stepsContainer: {
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      width: "85%",
    },
    stepRow: {
      display: "flex",
      flexDirection: "row",
      gap: "16px",
      alignItems: "start",
    },
    stepLabel: {
      backgroundColor: "#93c5fd",
      marginTop: "18px",
      color: "#1e40af",
      padding: "4px 12px",
      borderRadius: "8px",
      fontWeight: "500",
      fontSize: "14px",
      whiteSpace: "nowrap",
    },
    stepText: {
      color: "#1a365d",
      fontSize: "15px",
      lineHeight: "27.7px",
    },
    rowContainer: {
      display: "flex",
      gap: "16px",
      flexWrap: "wrap",
    },
    halfCard: {
      flex: 1,
      backgroundColor: "#D1EBFF",
      borderRadius: "12px",
      padding: "24px",
      position: "relative",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
      minWidth: "300px",
    },
    followCard: {
      flex: 1,
      backgroundColor: "#1E9AFF",
      borderRadius: "12px",
      padding: "24px",
      position: "relative",
      color: "white",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
      minWidth: "300px",
    },
    comingSoonTag: {
      position: "absolute",
      top: "25px",
      right: "24px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    comingSoonLabel: {
      backgroundColor: "#ef4444",
      color: "white",
      padding: "4px 8px",
      borderRadius: "4px",
      fontSize: "12px",
      fontWeight: "bold",
      transform: "rotate(6deg)",
      position: "absolute",
      right: "-16px",
      top: "-32px",
      textAlign: "center",
      lineHeight: "1.2",
    },
    signPost: {
      backgroundColor: "#fcd34d",
      width: "24px",
      height: "32px",
      borderRadius: "4px",
    },
    post: {
      width: "4px",
      height: "32px",
      backgroundColor: "#6b7280",
      position: "absolute",
      left: "12px",
      top: "32px",
    },
    list: {
      listStyleType: "disc",
      paddingLeft: "20px",
      marginTop: "8px",
      color: "#1a365d",
      fontSize: "15px",
      lineHeight: "1.7",
    },
    socialIcons: {
      position: "absolute",
      top: "24px",
      right: "24px",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: "4px",
    },
    hashTag: {
      backgroundColor: "#60a5fa",
      color: "white",
      fontWeight: "bold",
      padding: "4px 8px",
      borderRadius: "6px",
      marginBottom: "4px",
    },
    thumbsUp: {
      backgroundColor: "#facc15",
      borderRadius: "6px",
      padding: "4px",
      fontSize: "18px",
    },
    heart: {
      backgroundColor: "#ef4444",
      borderRadius: "6px",
      padding: "4px",
      fontSize: "18px",
    },
    socialIconRow: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      marginTop: "12px",
    },
    socialText: {
      fontSize: "15px",
      marginBottom: "24px",
      lineHeight: "1.5",
    },
    founderImage: {
      position: "absolute",
      top: "24px",
      right: "24px",
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      backgroundColor: "",
    },
    founderText: {
      color: "#1a365d",
      fontSize: "15px",
      lineHeight: "27.7px",
      marginBottom: "16px",
    },
    subHeader: {
      fontWeight: "600",
      color: "#1a365d",
      marginTop: "26px",
      marginBottom: "8px",
    },
  };

  return (
    <>
      <style>
        {`
          @media (max-width: 768px) {
            .overview-container {
              flex-direction: column !important;
              // padding: 1% !important;
              margin-top: 25% !important;
              margin-bottom: 5% !important;
            }
            .overview-container > div, .founder-message-container {
              width: 100% !important;
              margin-bottom: 1% !important;
            }
            .overview-row-container {
                flex-direction: column !important;
                gap: 16px !important;
            }
            .overview-half-card, .overview-follow-card {
                min-width: unset !important;
                flex: unset !important;
            }
            .overview-steps-container {
                width: 100% !important;
                gap: 0% !important;
                margin-top: 0px !important;
                margin-bottom: 0px !important;
            }
            .overview-card {
                max-width: 100% !important;
                padding: 0% !important;
                margin: 0% !important;
            }
            .overview-card > h2 {
                margin-left: 10px !important;
            }
          }
        `}
      </style>
      <div
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          minHeight: "100vh",
          width: "100%",
        }}
      >
        <div className="overview-container" style={styles.container}>
          {/* How To Use PPAI Section */}
          <div className="overview-card" style={styles.card}>
            <h2 style={styles.header}>How To Use PPAI</h2>

            {/* Steps */}
            <div
              className="overview-steps-container"
              style={styles.stepsContainer}
            >
              <div style={styles.stepRow}>
                <span style={styles.stepLabel}>Step 01</span>
                <p style={styles.stepText}>
                  Navigate to the Generate Paper tab and input the details of
                  the paper you want.
                </p>
              </div>

              <div style={styles.stepRow}>
                <span style={styles.stepLabel}>Step 02</span>
                <div>
                  <p style={styles.stepText}>
                    Will receive an automated email with all the required graphs
                    and images.
                  </p>
                </div>
              </div>

              <div style={styles.stepRow}>
                <span style={styles.stepLabel}>Step 03</span>
                <div>
                  <p style={styles.stepText}>
                    Sit your paper and use the mark scheme once complete to get
                    a grade. Average grade boundaries can be found at the top of
                    the resource documents emailed to you.
                  </p>
                </div>
              </div>

              <div style={styles.stepRow}>
                <span style={styles.stepLabel}>Step 04</span>
                <p style={styles.stepText}>
                  Access your old papers in the paper history tab.
                </p>
              </div>
            </div>
          </div>

          {/* Coming Soon & Follow Us Sections */}
          <div className="overview-row-container" style={styles.rowContainer}>
            {/* Coming Soon */}
            <div className="overview-half-card" style={styles.halfCard}>
              <h2 style={styles.header}>Coming Soon</h2>

              <div style={styles.comingSoonTag}>
                <img src={commingsoon} alt="" />
              </div>

              <ul style={styles.list}>
                <li>Analytics and grade tracking for every individual.</li>
                <li>
                  Custom Papers (pick whichever topics you want in your papers).
                </li>
                <li>2-minute video solutions on common questions.</li>
                <li>Expansion of subject options. Including AQA papers.</li>
              </ul>

              <div>
                <h3 style={styles.subHeader}>By 2026</h3>
                <ul style={styles.list}>
                  <li>Essay subjects included</li>
                  <li>GCSEs included</li>
                  <li>AI-powered blurting </li>
                </ul>
              </div>
            </div>

            {/* Follow Us */}
            <div className="overview-follow-card" style={styles.followCard}>
              <h2 style={{ color: "white" }}>Follow Us</h2>
              {/* <div style={styles.socialIcons}>
                <img src={grpimg} alt="" />
              </div> */}

              <p style={styles.socialText}>
                Follow for exam tips, how to an offer from the top 5 UK
                universities, business lessons, memes, the corporate journey of
                PPAI and plenty more…
              </p>
            </div>
          </div>
        </div>
        <div
          className="founder-message-container"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            fontFamily: "Arial, sans-serif",
            maxWidth: "1000px",
            width: "100%",
            margin: "20px auto",
          }}
        >
          {/* Founder's Message */}
          <div style={styles.card}>
            <h2 style={styles.header}>Founder's Message</h2>

            <div style={styles.founderImage}>
              <img
                src={mskgrp}
                alt=""
                style={{ width: "100%", height: "100%" }}
              />
            </div>
            <div>
              <p style={styles.founderText}>
                I needed this when I was doing my A-levels, and I couldn’t
                believe it didn’t exist, no AI generated past paper is acutely
                accurate to the exact papers and mark schemes. Together with my
                excellent team, I spent Year 13 designing the perfect solution
                to the universal shortage of past. Now past papers are readily
                available and different every time so you never have to scour
                the internet for outdated inaccurate papers again.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Overview;
