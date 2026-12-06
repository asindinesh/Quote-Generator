
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [quote, setQuote] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = "http://127.0.0.1:5000";

  // Fetch quote history
  const fetchHistory = async () => {
    try {
      const response = await fetch(`${API_URL}/api/history`);
      const data = await response.json();

      if (data.success) {
        setHistory(data.history);
      }
    } catch (err) {
      setError("Unable to load quote history.");
    }
  };

  // Generate a new quote
  const generateQuote = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/quote`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to generate quote.");
      }

      setQuote(data.quote);
      await fetchHistory();

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="app">
      <header>
        <h1>✨ Quote Generator</h1>
        <p>Find inspiration, one quote at a time.</p>
      </header>

      <main>
        <section className="quote-section">
          <h2>Your Daily Inspiration</h2>

          <div className="quote-card">
            {quote ? (
              <>
                <h3>"{quote.quote}"</h3>
                <p>— {quote.author}</p>
              </>
            ) : (
              <h3>Click below to discover an inspiring quote!</h3>
            )}
          </div>

          {error && <p className="error">{error}</p>}

          <button onClick={generateQuote} disabled={loading}>
            {loading ? "Generating..." : "Generate New Quote"}
          </button>
        </section>

        <section className="history-section">
          <h2>📚 Quote History</h2>

          {history.length === 0 ? (
            <p>No quotes saved yet. Generate your first quote!</p>
          ) : (
            <div className="history-list">
              {history.map((item) => (
                <div className="history-card" key={item.id}>
                  <p>"{item.quote}"</p>
                  <span>— {item.author}</span>
                  <small>{item.created_at}</small>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Quote Generator with History | Built with React & Flask</p>
      </footer>
    </div>
  );
}

export default App;

