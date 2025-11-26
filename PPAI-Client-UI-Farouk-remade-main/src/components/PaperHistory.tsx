import React, { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import "./style/PaperHistory.css";
import type { CSSProperties } from "react";
const PaperHistory = () => {
  const [showpapers, setshowPapers] = useState([]);
  const [userId, setUserId] = useState("");
  const [downloadingPaperId, setDownloadingPaperId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [paperLimit, setPaperLimit] = useState({});
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      const Id = user.userId;
      setUserId(Id);
      setToken(user.token);
    }
    if (!userId) return;

    const fetchpaper = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.REACT_APP_API_KEY}/papers/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (!response.ok) {
          throw new Error("Http error! status: " + response.status);
        }
        const data = await response.json();
        setshowPapers(data.data.papers);
        setPaperLimit(data.data);
        console.log(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchpaper();
  }, [userId, token]);

  const handleDownload = async (paperId) => {
    setDownloadingPaperId(paperId);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_KEY}/papers/download/${paperId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "paper.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to download paper.");
    } finally {
      setDownloadingPaperId(null);
    }
  };

  const filteredPapers = showpapers.filter((paper) => {
    const subjectName = paper.subject?.name?.toLowerCase() || "";
    const paperType = paper.paperType?.paperTypeName?.toLowerCase() || "";
    const boardName = paper.examBoard?.boardName?.toLowerCase() || "";

    return (
      subjectName.includes(searchTerm) ||
      paperType.includes(searchTerm) ||
      boardName.includes(searchTerm)
    );
  });

  const containerStyle: CSSProperties = {
    padding: "0px 20px",
    fontFamily: "sans-serif",
    backgroundColor: "#ffffff",
    minHeight: "100vh",
  };

  const headerStyle:CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    position: "relative",
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#000B33",
    marginBottom: "0px",
  };

  const searchContainerStyle: CSSProperties = {
    position: "relative",
    width: "50%",
    marginBottom: "20px",
  };

  const searchInputStyle = {
    width: "100%",
    padding: "14px 48px 14px 20px",
    borderRadius: "999px",
    backgroundColor: "#eeeaf3",
    border: "none",
    outline: "none",
    fontSize: "14px",
    color: "#333",
  };

  const searchIconStyle:CSSProperties = {
    position: "absolute",
    right: "-30px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#666",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
  };

  const cardStyle:CSSProperties = {
    backgroundColor: "#002645",
    padding: "20px 15px",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  };

  const subjectStyle = {
    marginTop: "0px",
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "16px",
    color: "#FFFF",
  };

  const tagStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "999px",
    padding: "6px 12px",
    fontSize: "12px",
    color: "#333",
    fontWeight: "500",
    marginRight: "80px",
    marginBottom: "65px",
    display: "flex",
  };

  const buttonStyle = {
    backgroundColor: "#FFFFFF",
    color: "#002645",
    padding: "10px 16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    alignSelf: "flex-start",
    width: "100%",
  };

  return (
    <div style={containerStyle} className="paper-history-container">
      <div style={headerStyle} className="paper-history-header">
        <h2 style={titleStyle}>Paper History</h2>
      </div>

      <div
        style={searchContainerStyle}
        className="paper-history-search-container"
      >
        <input
          type="text"
          placeholder="Search"
          style={searchInputStyle}
          className="paper-history-search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
        />
        <FiSearch
          style={searchIconStyle}
          className="paper-history-search-icon"
        />
      </div>

      <div
        style={{ display: "flex", gap: "12px", marginBottom: "20px" }}
        className="paper-history-info-container"
      >
        <div
          style={{
            backgroundColor: "#162038",
            padding: "8px 18px",
            borderRadius: "30px",
            color: "white",
            fontFamily: "Poppins, sans-serif",
            fontSize: "14px",
            fontWeight: 500,
            whiteSpace: "nowrap",
          }}
          className="paper-history-info"
        >
          {/* Papers Allowed : {paperLimit.paperAllowed} */}
        </div>
        <div
          style={{
            backgroundColor: "#00BFA5",
            padding: "8px 18px",
            borderRadius: "30px",
            color: "white",
            fontFamily: "Poppins, sans-serif",
            fontSize: "14px",
            fontWeight: 500,
            whiteSpace: "nowrap",
          }}
          className="paper-history-info"
        >
          Generated : {paperLimit.generated}
        </div>
        <div
          style={{
            backgroundColor: "#160FD6",
            padding: "8px 18px",
            borderRadius: "30px",
            color: "white",
            fontFamily: "Poppins, sans-serif",
            fontSize: "14px",
            fontWeight: 500,
            whiteSpace: "nowrap",
          }}
          className="paper-history-info"
        >
          {/* Remaining : {paperLimit.paperRemaining} */}
        </div>
      </div>

      <div style={gridStyle}>
        {loading ? (
          <div
            style={{ textAlign: "center", marginTop: "40px", fontSize: "18px" }}
          >
            Loading papers...
          </div>
        ) : (
          filteredPapers.map((paper, index) => (
            <div key={index} style={cardStyle}>
              <div>
                <h3 style={subjectStyle}>{paper.subject.name}</h3>
                <div style={{ display: "flex", flexWrap: "wrap" }}>
                  <span
                    style={{
                      color: "white",
                      fontSize: "11px",
                      marginBottom: "20px",
                      width: "100%",
                    }}
                  >
                    {paper.paperType.paperTypeName}
                  </span>
                  <span style={tagStyle} className="paper-history-tag">
                    {paper.examBoard.boardName}
                  </span>
                </div>
              </div>
              <button
                style={buttonStyle}
                onClick={() => handleDownload(paper._id)}
                disabled={downloadingPaperId === paper._id}
              >
                {downloadingPaperId === paper._id
                  ? "Downloading..."
                  : "Download"}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PaperHistory;
