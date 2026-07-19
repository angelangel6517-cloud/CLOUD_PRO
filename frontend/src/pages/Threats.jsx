import React, { useEffect, useState } from "react";
import "../styles/Threats.css";

function Threats() {
  const role = localStorage.getItem("role");

  const [threats, setThreats] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // AI Security Assistant
  const [question, setQuestion] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const loadThreats = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/threats/"
      );

      const data = await response.json();

      const formattedData = data.map((item) => ({
        id: item.id,
        type: item.name,
        severity: item.severity,
        status: item.status,
      }));

      setThreats(formattedData);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadThreats();
  }, []);

  const handleAdd = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/threats/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            threat_name: "New Suspicious Activity",
            severity: "Medium",
            status: "Active",
          }),
        }
      );

      if (response.ok) {
        alert("Threat added successfully!");
        loadThreats();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = async (threat) => {
    const threatName = prompt(
      "Enter Threat Name",
      threat.type
    );

    if (!threatName) return;

    const severity = prompt(
      "Enter Severity",
      threat.severity
    );

    if (!severity) return;

    const status = prompt(
      "Enter Status",
      threat.status
    );

    if (!status) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/threats/${threat.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            threat_name: threatName,
            severity: severity,
            status: status,
          }),
        }
      );

      if (response.ok) {
        alert("Threat updated successfully!");
        loadThreats();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this threat?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/threats/${id}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        alert("Threat deleted successfully!");
        loadThreats();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // AI Security Assistant
  const askAI = async () => {
    if (!question.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/ai/security-assistant",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: question,
          }),
        }
      );

      const data = await response.json();

      if (data.answer) {
        setAiAnswer(data.answer);
      } else {
        setAiAnswer("No response received from AI.");
      }
    } catch (error) {
      console.error(error);
      setAiAnswer("Unable to connect to AI.");
    }

  setLoading(false);
};

const filteredThreats = threats.filter((t) => {
  const matchSearch = t.type
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchFilter =
    filter === "All" || t.severity === filter;

  return matchSearch && matchFilter;
});
  return (
    <div className="threats-container">

      <div className="threats-header">
        <h2>🚨 Threat Monitoring System</h2>
        <p>
          Role: <b>{role}</b>
        </p>
      </div>

      <div className="controls">

        <input
          type="text"
          placeholder="Search threats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        {role === "admin" && (
          <button
            className="add-btn"
            onClick={handleAdd}
          >
            + Add Threat
          </button>
        )}

      </div>

      <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Threat Type</th>
              <th>Severity</th>
              <th>Status</th>

              {role === "admin" && (
                <th>Action</th>
              )}

            </tr>
          </thead>

          <tbody>

            {filteredThreats.map((t) => (

              <tr key={t.id}>

                <td>{t.id}</td>

                <td>{t.type}</td>

                <td>
                  <span
                    className={`badge ${t.severity.toLowerCase()}`}
                  >
                    {t.severity}
                  </span>
                </td>

                <td>
                  <span
                    className={`status ${t.status.toLowerCase()}`}
                  >
                    {t.status}
                  </span>
                </td>

                {role === "admin" && (

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(t)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(t.id)}
                    >
                      Delete
                    </button>

                  </td>

                )}

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="ai-card">

        <h3>🛡️ Security Assistant</h3>

        <p>
          Ask cybersecurity-related questions about threats,
          malware, phishing, ransomware, cloud security,
          SQL injection, XSS, AWS security, and more.
        </p>

    <input
  className="ai-input"
          type="text"
          placeholder="Ask a cybersecurity question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px"
          }}
        />

        <button
  className="ai-button"
          onClick={askAI}
          style={{
            marginTop: "15px"
          }}
        >
          {loading ? "Thinking..." : "Ask"}
        </button>

        {aiAnswer && (

         
          <div className="ai-answer">
            {aiAnswer}
          </div>

        )}

      </div>

    </div>
  );
}

export default Threats;