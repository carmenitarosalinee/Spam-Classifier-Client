import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("https://spam-classifier-api-production.up.railway.app/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();
      setResult(data.prediction);
    } catch (error) {
      setResult("Error: Could not connect to API 😢");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>📩 Spam Classifier</h1>
      <p className="subtitle">Check whether your message is spam or safe</p>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <textarea
            rows="4"
            placeholder="Enter your message here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Checking..." : "Check Spam"}
          </button>
        </form>

        {result && (
          <div className={`result ${result === "spam" ? "spam" : "ham"}`}>
            {result === "spam" ? "🚨 This is SPAM!" : "✅ This is NOT SPAM!"}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
