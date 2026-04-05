import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function ApplyLeave({ setUser }) {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
  const [remaining, setRemaining] = useState(3);
  const [showConfirm, setShowConfirm] = useState(false);
  const [summary, setSummary] = useState(null);

  const username = localStorage.getItem("username");

  useEffect(() => {
    if (username) {
      axios.get(`http://localhost:5000/api/remaining/${username}`)
        .then(res => setRemaining(res.data.remainingDays))
        .catch(err => console.log("Error fetching remaining days", err));
    }
  }, [username]);

  const handleApply = async () => {
    if (!fromDate || !toDate || !reason) {
      alert("Please fill all fields");
      return;
    }
    const start = new Date(fromDate);
    const end = new Date(toDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // reset time to start of today

    // Validate: from date cannot be in the past
    if (start < today) {
      alert("⚠️ You cannot apply leave for past dates!");
      return;
    }

    // Validate: to date cannot be before from date
    if (end < start) {
      alert("⚠️ To Date must be after From Date!");
      return;
    }

    const totalDays = (end - start) / (1000 * 60 * 60 * 24) + 1;

    const extraDays = Math.max(totalDays - remaining, 0);

    try {
      const userRes = await axios.get(`http://localhost:5000/api/userinfo/${username}`);
      const salary = userRes.data.salary;
      const perDay = salary / 30;
      const deduction = extraDays * perDay;

      setSummary({ totalDays, remainingDays: remaining, extraDays, salary, deduction: deduction.toFixed(2) });
      setShowConfirm(true);
    } catch (err) {
      alert("Could not fetch user info. Please try again.");
    }
  };

  const confirmApply = async () => {
    try {
      await axios.post("http://localhost:5000/api/apply", { username, fromDate, toDate, reason });
      setShowConfirm(false);
      alert("Leave Applied Successfully!");
      window.location.reload();
    } catch (err) {
      alert("Failed to apply leave. Please try again.");
    }
  };

  return (
    <div>
      <Navbar setUser={setUser} />

      <div className="apply-wrapper">
        <div className="apply-card">
          <h2>Apply for Leave</h2>
          <p style={{ color: "var(--text-light)", fontSize: "14px", marginBottom: "20px" }}>
            Fill in the details below to submit your leave request
          </p>

          <div className="remaining-badge">
            🗓️ Free Leave Days Remaining This Month: <strong>{remaining}</strong>
          </div>

          <div className="form-group">
            <label>From Date</label>
            <input
              type="date"
              min={new Date().toISOString().split("T")[0]}
              onChange={e => setFromDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>To Date</label>
            <input
              type="date"
              min={fromDate || new Date().toISOString().split("T")[0]}
              onChange={e => setToDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Reason for Leave</label>
            <input placeholder="e.g. Medical, Personal, Family emergency..." onChange={e => setReason(e.target.value)} />
          </div>

          <button className="apply-btn" onClick={handleApply}>
            Review & Submit Leave →
          </button>
        </div>
      </div>

      {/* Modal */}
      {showConfirm && summary && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>📋 Leave Summary</h3>

            <div className="modal-row">
              <span className="modal-label">Days Applied</span>
              <span className="modal-value">{summary.totalDays} days</span>
            </div>
            <div className="modal-row">
              <span className="modal-label">Free Days Remaining</span>
              <span className={`modal-value ${summary.remainingDays > 0 ? "green" : "red"}`}>
                {summary.remainingDays} days
              </span>
            </div>
            <div className="modal-row">
              <span className="modal-label">Extra Days (Paid)</span>
              <span className={`modal-value ${summary.extraDays > 0 ? "orange" : "green"}`}>
                {summary.extraDays} days
              </span>
            </div>
            <div className="modal-row">
              <span className="modal-label">Per Day Salary</span>
              <span className="modal-value">₹{(summary.salary / 30).toFixed(2)}</span>
            </div>
            <div className="modal-row">
              <span className="modal-label" style={{ fontSize: "15px" }}>Salary Deducted</span>
              <span className={`modal-value ${summary.extraDays > 0 ? "red" : "green"}`} style={{ fontSize: "16px" }}>
                {summary.extraDays > 0 ? `₹${summary.deduction}` : "₹0 — No deduction"}
              </span>
            </div>

            {summary.extraDays > 0 && (
              <div className="modal-formula">
                {summary.extraDays} extra days × ₹{(summary.salary / 30).toFixed(2)}/day = ₹{summary.deduction}
              </div>
            )}

            <div className="modal-buttons">
              <button className="modal-cancel" onClick={() => setShowConfirm(false)}>Cancel</button>
              <button className="modal-confirm" onClick={confirmApply}>Confirm Apply ✓</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApplyLeave;