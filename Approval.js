import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function Approval({ setUser }) {
  const [leaves, setLeaves] = useState([]);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    axios.get("http://localhost:5000/api/all")
      .then(res => setLeaves(res.data))
      .catch(err => console.log("Error fetching leaves", err));
  }, []);

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/update/${id}`, { status });
    window.location.reload();
  };

  const total = leaves.length;
  const pending = leaves.filter(l => l.status === "Pending").length;
  const approved = leaves.filter(l => l.status === "Approved").length;
  const rejected = leaves.filter(l => l.status === "Rejected").length;

  const filtered = leaves.filter(l => {
    const matchTab = activeTab === "All" || l.status === activeTab;
    const matchSearch = l.username.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div>
      <Navbar setUser={setUser} />

      <div className="page-wrapper">
        <h2 style={{ textAlign: "center", fontFamily: "Playfair Display, serif", fontSize: "32px", color: "var(--forest)", marginBottom: "30px" }}>
          Admin Dashboard
        </h2>

        {/* Dashboard Cards */}
        <div className="dashboard-cards">
          <div className="dash-card dash-total">
            <div className="dash-number">{total}</div>
            <div className="dash-label">Total Leaves</div>
          </div>
          <div className="dash-card dash-pending">
            <div className="dash-number">{pending}</div>
            <div className="dash-label">Pending</div>
          </div>
          <div className="dash-card dash-approved">
            <div className="dash-number">{approved}</div>
            <div className="dash-label">Approved</div>
          </div>
          <div className="dash-card dash-rejected">
            <div className="dash-number">{rejected}</div>
            <div className="dash-label">Rejected</div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {["All", "Pending", "Approved", "Rejected"].map(tab => (
            <button
              key={tab}
              className={`filter-tab ${activeTab === tab ? `active-${tab.toLowerCase()}` : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "All" ? `All (${total})` :
               tab === "Pending" ? `⏳ Pending (${pending})` :
               tab === "Approved" ? `✓ Approved (${approved})` :
               `✗ Rejected (${rejected})`}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍  Search by faculty name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="card" style={{ maxWidth: "1100px", margin: "0 auto", padding: "0", overflow: "hidden" }}>
          <table>
            <thead>
              <tr>
                <th>Faculty</th>
                <th>From</th>
                <th>To</th>
                <th>Days</th>
                <th>Reason</th>
                <th>Deduction</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", padding: "40px", color: "var(--text-light)" }}>
                    <div style={{ fontSize: "36px", marginBottom: "8px" }}>📭</div>
                    No leave requests found.
                  </td>
                </tr>
              ) : (
                filtered.map(leave => (
                  <tr key={leave._id}>
                    <td><strong>{leave.username}</strong></td>
                    <td>{leave.fromDate.substring(0, 10)}</td>
                    <td>{leave.toDate.substring(0, 10)}</td>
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
                        {leave.status}
                      </span>
                    </td>
                    <td>
                      {leave.status === "Pending" ? (
                        <>
                          <button className="btn-approve" onClick={() => updateStatus(leave._id, "Approved")}>
                            ✅ Approve
                          </button>
                          <button className="btn-reject" onClick={() => updateStatus(leave._id, "Rejected")}>
                            ❌ Reject
                          </button>
                        </>
                      ) : (
                        <span style={{ color: "var(--text-light)", fontSize: "13px" }}>— No action</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Approval;