import { useState } from "react";
import "./style/PaperHistory.css";
const ResourcePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [click, setClicked] = useState(null);
  const searchInputStyle = {
    width: "50%",
    padding: "14px 48px 14px 20px",
    borderRadius: "999px",
    backgroundColor: "#eeeaf3",
    border: "none",
    outline: "none",
    fontSize: "14px",
    color: "#333",
  };
  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
  };
  const buttonStyle = {
    backgroundColor: "white",
    color: "#002645",
    padding: "5px 16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    textDecoration: "none",
    transition: "all 0.3s ease",
  };

  const subjectStyle = {
    marginTop: "0px",
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "16px",
    color: "#FFFF",
  };
  const cardStyle = {
    backgroundColor: "#002645",
    marginTop: "20px",
    padding: "20px 15px",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  };

  const carddata = [
    {
      id: 1,
      name: "Chemistry",
      boardname: "EDEXCEL",
      level: "A-Level",
      path: "https://docs.google.com/document/d/1BuYSI38Hz_oaAKSgm_N3dHj5ClLaZVQWlPaMy1BAiEU/edit?usp=sharing",
    },
    {
      id: 2,
      name: "Chemistry",
      boardname: "OCR A",
      level: "A-Level",
      path: "https://docs.google.com/document/d/1Goi0S1p2CPE-p2j_S4NzyjU3QwlIcK9M/edit?usp=sharing&ouid=103104192959794215902&rtpof=true&sd=true",
    },
    {
      id: 3,
      name: "Biology",
      boardname: "EDEXCEL",
      level: "A-Level",
      path: "https://docs.google.com/document/d/1GoYGNxW3Xd-tRMQFm6cJT-YleMM__mlEK1s-BrYNqkY/edit?usp=sharing",
    },
    {
      id: 4,
      name: "Biology",
      boardname: "OCR A",
      level: "A-Level",
      path: "https://docs.google.com/document/d/10DvYxWr_Ai8Q_TLfm61Nah7M0_KHBEPgyFOxgv7mrFw/edit?usp=sharing",
    },
    {
      id: 5,
      name: "Maths",
      boardname: "EDEXCEL",
      level: "A-Level",
      path: "https://docs.google.com/document/d/1LgaDENRWbze4ROmVrJiY-zeXyGWRLDo5NAsqsazVv4I/edit?usp=sharing",
    },
    {
      id: 6,
      name: "Maths",
      boardname: "OCR A",
      level: "A-Level",
      path: "https://docs.google.com/document/d/1QitBsyEHf3SLh705EdguGWLZppPG2HRsuXAP0VsV63E/edit?usp=sharing",
    },
  ];
  const filteredData = carddata.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.boardname.toLowerCase().includes(searchTerm.toLocaleLowerCase()) ||
      item.level.toLowerCase().includes(searchTerm.toLowerCase())
  );
  function handleclick(path, id) {
    setClicked(id);
    setTimeout(() => setClicked(null), 200);
    window.open(path, "_blank");
  }

  return (
    <div className="main" >
      <h2 style={{ color: "#000B33" }}>Resource Page</h2>
      <input
        type="text"
        placeholder="Search"
        style={searchInputStyle}
        className="paper-history-search-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div style={gridStyle} className="resource-grid">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div key={item.id} style={cardStyle} className="resource-card">
              <div>
                <h3 style={subjectStyle}>{item.name}</h3>
              </div>
              <div style={{ gap: "1%", display: "flex", marginBottom: "10%" }}>
                <span
                  style={{
                    // color: "black",
                    borderRadius: "18px",
                    backgroundColor: "white",
                    padding: "2px 5px",
                    color: "#002645",
                  }}
                >
                  {item.boardname}
                </span>
                <span
                  style={{
                    // color: "black",
                    borderRadius: "18px",
                    backgroundColor: "white",
                    padding: "2px 5px",
                    color: "#002645",
                  }}
                >
                  {item.level}
                </span>
              </div>
              <div style={{ ...buttonStyle, textAlign: "center" }}>
                <button
                  style={buttonStyle}
                  onClick={() => handleclick(item.path, item.id)}
                >
                  {click === item.id ? "Opening..." : "Access"}
                </button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: "#002645", fontWeight: "bold" }}>
            No resources found
          </p>
        )}
      </div>
    </div>
  );
};
export default ResourcePage;
