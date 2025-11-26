import React, { useEffect, useState } from "react";
import paperimg from "../assets/paper.svg";
import { useSearchParams } from "react-router-dom";
import "./style/GeneratePaperForm.css";
const GeneratePaperForm = () => {
  const [formData, setFormData] = useState({
    user: "",
    subject: "",
    board: "",
    paperType: "",
  });
  const [error, setError] = useState(null);
  const [subjectName, setsubjectName] = useState([]);
  const [boardName, setboardName] = useState([]);
  const [paperType, setpaperType] = useState([]);
  const [userId, setUserId] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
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

  useEffect(() => {
    if (token) {
      fetchSubject();
      fetchExamBoard();
    }
  }, [token]);

  useEffect(() => {
    if (formData.board && formData.subject) {
      papertype(formData.board, formData.subject);
    } else {
      setpaperType([]);
    }
  }, [formData.board, formData.subject]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsGenerating(true);

    const postdata = {
      userId: userId,
      subject: formData.subject,
      examBoard: formData.board,
      paperType: formData.paperType,
    };

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_KEY}/paper-generation/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(postdata),
        }
      );

      if (!response.ok) {
        const errorText = await response.json();
        throw new Error(errorText.message || "Failed to generate PDF");
      }

      const blob = await response.blob();
      const contentDisposition = response.headers.get("Content-Disposition");
      let fileName = "generated-paper.pdf";
      if (contentDisposition && contentDisposition.includes("filename=")) {
        const match = contentDisposition.match(/filename="?([^"]+)"?/);
        if (match?.[1]) fileName = match[1];
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error:", error);
      setError(error.message || "Something went wrong");
    } finally {
      setIsGenerating(false);
    }
  };

  const fetchSubject = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_KEY}/subjects`,
        { 
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      setsubjectName(data.data || []);
    } catch (err) {
      console.log("internal Error", err.message);
    }
  };

  const fetchExamBoard = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_KEY}/examBoards`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      setboardName(data.data || []);
    } catch (err) {
      console.log("internal Error", err.message);
    }
  };

  const papertype = async (examBoardId, subjectId) => {
    try {
      if (!examBoardId || !subjectId) {
        setpaperType([]);
        return;
      }
      const response = await fetch(
        `${process.env.REACT_APP_API_KEY}/paperTypes?board=${examBoardId}&subjectId=${subjectId}`,
        {
          headers: {
            "Content-Type":"application/json",
            Authorization:`Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      setpaperType(data.data || []);
    } catch (err) {
      console.log("internal error", err.message);
    }
  };

  return (
    <>
      {error && (
        <div className="error-bar">
          <button className="error-close" onClick={() => setError(null)}>
            ✕
          </button>
          <span>{error}</span>
        </div>
      )}
      <div className="form-wrapper">
        <h1 className="form-title">Generate Paper</h1>
        <hr />
        <br />
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              Subject <span className="required">*</span>
            </label>
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            >
              <option value="">Select a subject</option>
              {subjectName.map((e) => (
                <option key={e._id} value={e._id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>
              Exam Board <span className="required">*</span>
            </label>
            <select
              name="board"
              value={formData.board}
              onChange={handleChange}
              required
            >
              <option value="">Select an exam board</option>
              {boardName.map((e) => (
                <option key={e._id} value={e._id}>
                  {e.boardName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>
              Paper Type <span className="required">*</span>
            </label>
            <select
              name="paperType"
              value={formData.paperType}
              onChange={handleChange}
              required
            >
              <option value="">Select paper type</option>
              {paperType.map((e) => (
                <option key={e._id} value={e._id}>
                  {e.paperTypeName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-btn-wrapper">
            <button type="submit" disabled={isGenerating}>
              {isGenerating ? "Generating..." : "Generate Paper"}
            </button>
          </div>
        </form>

        <div className="info-box">
          <div className="info-header">
            <h3>Understanding How PPAI Works</h3>
            <img src={paperimg} alt="info" height={37} />
          </div>
          <p>
            As noted in the terms and conditions, these papers are generated by
            AI. The prompts are complex and aim to ensure the mark schemes are
            accurate, but we can’t promise that there are no mistakes in the
            mark schemes. If unsure of a marking point, we recommend asking a
            qualified teacher. You should never receive the same question twice
            on one account or receive any questions that have come up in
            official past papers, but if this is the case it is purely by
            chance.
          </p>
        </div>
      </div>
    </>
  );
};

export default GeneratePaperForm;
