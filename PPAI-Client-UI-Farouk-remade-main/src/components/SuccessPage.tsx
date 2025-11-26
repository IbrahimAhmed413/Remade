import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function SuccessPage() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [userId, setUserId] = useState("");
  const [invoiceUrl, setInvoiceUrl] = useState(null);
  const [token, setToken] = useState("");
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);

      console.log("user", user.userId);

      if (user?.userId && user?.token) {
        setUserId(user.userId);
        setToken(user.token);
      }
    }
  }, []);
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_KEY_3}/user/${userId}/invoices`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setInvoiceUrl(data.invoiceUrl))
      .catch((err) => console.error("Fetch invoice error:", err));
  }, [sessionId, userId, token]);

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1> Payment Successful</h1>
      <p>Thank you for subscribing!</p>
      {invoiceUrl ? (
        <>
          <p>You can view your invoice below:</p>
          <a href={invoiceUrl} target="_blank" rel="noopener noreferrer">
            <button style={{ padding: "10px 20px", fontSize: "16px" }}>
              View Invoice
            </button>
          </a>
        </>
      ) : (
        <p>Loading your invoice...</p>
      )}
    </div>
  );
}
