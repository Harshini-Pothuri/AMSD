import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function LeaveHistory({ setUser }) {
  const [leaves, setLeaves] = useState([]);
  const username = localStorage.getItem("username");

  useEffect(() => {
    if (username) {
      axios.get(`http://localhost:5000/api/history/${username}`)
        .then((res) => setLeaves(res.data))
        .catch((err) => console.log("Error fetching leave history", err));
    }
  }, [username]);

  const approved = leaves.filter(l => l.status === "Approved").length;
  const pending = leaves.filter(l => l.status === "Pending").length;
  const rejected = leaves.filter(l => l.status === "Rejected").length;

  return (
    <div>
      <Navbar setUser={setUser} />

      <div className="page-wrapper">
        {/* Mini stats */}
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginBottom: "30px", flexWrap: "wrap" }}>
          <div style={{ background: "white", borderRadius: "12px", padding: "16px 28px", textAlign: "center", boxShadow: "0 2px 12px var(--shadow)", minWidth: "120px" }}>
            <div style={{ fontSize: "28px", fontWeight: "700", color: "var(--forest)", fontFamily: "Playfair Display, serif" }}>{leaves.length}</div>
            <div style={{ fontSize: "12px", color: "var(--text-light)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>Total</div>
          </div>
          <div style={{ background: "white", borderRadius: "12px", padding: "16px 28px", textAlign: "center", boxShadow: "0 2px 12px var(--shadow)", minWidth: "120px" }}>
            <div style={{ fontSize: "28px", fontWeight: "700", color: "#2e7d32", fontFamily: "Playfair Display, serif" }}>{approved}</div>
            <div style={{ fontSize: "12px", color: "var(--text-light)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>Approved</div>
          </div>
          <div style={{ background: "white", borderRadius: "12px", padding: "16px 28px", textAlign: "center", boxShadow: "0 2px 12px var(--shadow)", minWidth: "120px" }}>
            <div style={{ fontSize: "28px", fontWeight: "700", color: "#e65100", fontFamily: "Playfair Display, serif" }}>{pending}</div>
            <div style={{ fontSize: "12px", color: "var(--text-light)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>Pending</div>
          </div>
          <div style={{ background: "white", borderRadius: "12px", padding: "16px 28px", textAlign: "center", boxShadow: "0 2px 12px var(--shadow)", minWidth: "120px" }}>
            <div style={{ fontSize: "28px", fontWeight: "700", color: "#c62828", fontFamily: "Playfair Display, serif" }}>{rejected}</div>
            <div style={{ fontSize: "12px", color: "var(--text-light)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>Rejected</div>
          </div>
        </div>

        {/* Table */}
        <div className="card" style={{ maxWidth: "850px", margin: "0 auto" }}>
          <h2>📋 My Leave History</h2>
          {leaves.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px", color: "var(--text-light)" }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>📭</div>
              <p>No leave records found. Apply your first leave!</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>From</th>
                  <th>To</th>
                  <th>Days</th>
                  <th>Reason</th>
                  <th>Deduction</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map((leave) => (
                  <tr key={leave._id}>
                    <td>{new Date(leave.fromDate).toISOString().split("T")[0]}</td>
                    <td>{new Date(leave.toDate).toISOString().split("T")[0]}</td>
                    <td><strong>{leave.totalDays}</strong></td>
                    <td>{leave.reason}</td>
                    <td style={{ color: leave.deduction > 0 ? "#c62828" : "#2e7d32", fontWeight: "600" }}>
                      {leave.deduction > 0 ? `₹${leave.deduction.toFixed(2)}` : "₹0"}
                    </td>
                    <td>
                      <span className={
                        leave.status === "Approved" ? "status-approved" :
                        leave.status === "Rejected" ? "status-rejected" : "status-pending"
                      }>
                        {leave.status === "Approved" ? "✓ " : leave.status === "Rejected" ? "✗ " : "⏳ "}
                        {leave.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default LeaveHistory;