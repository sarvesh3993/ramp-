import React, { useState } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const projects = [
    {
      id: 1,
      name: "Vendor Development Programme",
      district: "Shimla",
      status: "On Track",
      progress: 78,
      budget: "₹3.2 Cr",
      expenditure: "₹2.4 Cr",
    },
    {
      id: 2,
      name: "Export Awareness Workshops",
      district: "Kangra",
      status: "Delayed",
      progress: 64,
      budget: "₹2.6 Cr",
      expenditure: "₹1.8 Cr",
    },
    {
      id: 3,
      name: "Women Entrepreneurship Support",
      district: "Mandi",
      status: "At Risk",
      progress: 58,
      budget: "₹1.5 Cr",
      expenditure: "₹0.95 Cr",
    },
  ];

  const grievances = [
    { id: "GR-001", subject: "Payment delay", status: "Open" },
    { id: "GR-002", subject: "Login issue", status: "Resolved" },
    { id: "GR-003", subject: "Product approval pending", status: "In Review" },
  ];

  const products = [
    { id: 1, name: "Kullu Shawl", district: "Kullu", price: "₹2,850" },
    { id: 2, name: "Chamba Rumal", district: "Chamba", price: "₹3,200" },
    { id: 3, name: "Kangra Tea", district: "Kangra", price: "₹540" },
  ];

  const styles = {
    page: {
      fontFamily: "Arial, sans-serif",
      background: "#f4f6f8",
      minHeight: "100vh",
      margin: 0,
      padding: 0,
    },
    header: {
      background: "#0f172a",
      color: "white",
      padding: "20px",
    },
    title: {
      margin: 0,
      fontSize: "28px",
    },
    subtitle: {
      margin: "6px 0 0 0",
      color: "#cbd5e1",
    },
    container: {
      display: "flex",
      minHeight: "calc(100vh - 88px)",
    },
    sidebar: {
      width: "240px",
      background: "white",
      borderRight: "1px solid #ddd",
      padding: "20px",
    },
    sidebarBtn: {
      display: "block",
      width: "100%",
      textAlign: "left",
      padding: "12px",
      marginBottom: "10px",
      border: "none",
      borderRadius: "8px",
      background: "#e2e8f0",
      cursor: "pointer",
      fontWeight: "bold",
    },
    activeBtn: {
      background: "#2563eb",
      color: "white",
    },
    content: {
      flex: 1,
      padding: "20px",
    },
    cardGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "16px",
      marginBottom: "20px",
    },
    card: {
      background: "white",
      borderRadius: "12px",
      padding: "18px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    },
    cardTitle: {
      margin: "0 0 8px 0",
      fontSize: "16px",
      color: "#475569",
    },
    cardValue: {
      margin: 0,
      fontSize: "28px",
      fontWeight: "bold",
      color: "#111827",
    },
    sectionTitle: {
      marginBottom: "16px",
      color: "#111827",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      background: "white",
      borderRadius: "12px",
      overflow: "hidden",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    },
    th: {
      background: "#1e293b",
      color: "white",
      padding: "12px",
      textAlign: "left",
      fontSize: "14px",
    },
    td: {
      padding: "12px",
      borderBottom: "1px solid #e5e7eb",
      fontSize: "14px",
    },
    progressBar: {
      width: "100%",
      background: "#e5e7eb",
      borderRadius: "999px",
      height: "10px",
      overflow: "hidden",
    },
    progressFill: {
      height: "10px",
      background: "#2563eb",
    },
    formGroup: {
      marginBottom: "14px",
    },
    input: {
      width: "100%",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #cbd5e1",
      marginTop: "6px",
      boxSizing: "border-box",
    },
    textarea: {
      width: "100%",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #cbd5e1",
      marginTop: "6px",
      minHeight: "100px",
      boxSizing: "border-box",
    },
    button: {
      background: "#2563eb",
      color: "white",
      border: "none",
      padding: "10px 16px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
    },
    badge: (status) => ({
      display: "inline-block",
      padding: "4px 10px",
      borderRadius: "999px",
      fontSize: "12px",
      fontWeight: "bold",
      background:
        status === "On Track"
          ? "#dcfce7"
          : status === "Delayed"
          ? "#fef3c7"
          : status === "Resolved"
          ? "#dcfce7"
          : status === "Open"
          ? "#fee2e2"
          : "#e0e7ff",
      color:
        status === "On Track"
          ? "#166534"
          : status === "Delayed"
          ? "#92400e"
          : status === "Resolved"
          ? "#166534"
          : status === "Open"
          ? "#991b1b"
          : "#3730a3",
    }),
  };

  const renderDashboard = () => (
    <>
      <div style={styles.cardGrid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Total Projects</h3>
          <p style={styles.cardValue}>128</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Budget Allocated</h3>
          <p style={styles.cardValue}>₹24.8 Cr</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Expenditure</h3>
          <p style={styles.cardValue}>₹16.3 Cr</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Registered Users</h3>
          <p style={styles.cardValue}>4,862</p>
        </div>
      </div>

      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Project Progress Overview</h2>
        {projects.map((project) => (
          <div key={project.id} style={{ marginBottom: "18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <strong>{project.name}</strong>
              <span style={styles.badge(project.status)}>{project.status}</span>
            </div>
            <div style={{ fontSize: "14px", color: "#64748b", marginBottom: "6px" }}>
              {project.district} | Budget: {project.budget} | Expenditure: {project.expenditure}
            </div>
            <div style={styles.progressBar}>
              <div style={{ ...styles.progressFill, width: `${project.progress}%` }} />
            </div>
            <div style={{ fontSize: "13px", color: "#475569", marginTop: "4px" }}>
              {project.progress}% completed
            </div>
          </div>
        ))}
      </div>
    </>
  );

  const renderProjects = () => (
    <>
      <h2 style={styles.sectionTitle}>Project Monitoring</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Project</th>
            <th style={styles.th}>District</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Progress</th>
            <th style={styles.th}>Budget</th>
            <th style={styles.th}>Expenditure</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
              <td style={styles.td}>{project.name}</td>
              <td style={styles.td}>{project.district}</td>
              <td style={styles.td}>
                <span style={styles.badge(project.status)}>{project.status}</span>
              </td>
              <td style={styles.td}>{project.progress}%</td>
              <td style={styles.td}>{project.budget}</td>
              <td style={styles.td}>{project.expenditure}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );

  const renderGrievances = () => (
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "20px" }}>
      <div>
        <h2 style={styles.sectionTitle}>Grievance Register</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Ticket ID</th>
              <th style={styles.th}>Subject</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {grievances.map((item) => (
              <tr key={item.id}>
                <td style={styles.td}>{item.id}</td>
                <td style={styles.td}>{item.subject}</td>
                <td style={styles.td}>
                  <span style={styles.badge(item.status)}>{item.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Raise Ticket</h2>
        <div style={styles.formGroup}>
          <label>Subject</label>
          <input style={styles.input} placeholder="Enter subject" />
        </div>
        <div style={styles.formGroup}>
          <label>Description</label>
          <textarea style={styles.textarea} placeholder="Describe the issue" />
        </div>
        <button style={styles.button}>Submit</button>
      </div>
    </div>
  );

  const renderBrandHP = () => (
    <>
      <h2 style={styles.sectionTitle}>Brand HP Marketplace</h2>
      <div style={styles.cardGrid}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>
            <div
              style={{
                height: "120px",
                background: "#e2e8f0",
                borderRadius: "8px",
                marginBottom: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#475569",
                fontWeight: "bold",
              }}
            >
              Product Image
            </div>
            <h3 style={{ margin: "0 0 8px 0" }}>{product.name}</h3>
            <p style={{ margin: "0 0 8px 0", color: "#64748b" }}>{product.district}</p>
            <p style={{ margin: "0 0 12px 0", fontWeight: "bold" }}>{product.price}</p>
            <button style={styles.button}>View Product</button>
          </div>
        ))}
      </div>
    </>
  );

  const renderUsers = () => (
    <>
      <h2 style={styles.sectionTitle}>Users & Roles</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Role</th>
            <th style={styles.th}>Access</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={styles.td}>Department Admin</td>
            <td style={styles.td}>Full dashboard, approvals, reports, users</td>
          </tr>
          <tr>
            <td style={styles.td}>SPIU Officer</td>
            <td style={styles.td}>Project tracking, approvals, reports</td>
          </tr>
          <tr>
            <td style={styles.td}>Implementing Agency</td>
            <td style={styles.td}>Update projects, expenditures, upload documents</td>
          </tr>
          <tr>
            <td style={styles.td}>Artisan / Seller</td>
            <td style={styles.td}>Product listing, profile, orders</td>
          </tr>
          <tr>
            <td style={styles.td}>Buyer</td>
            <td style={styles.td}>Browse, purchase, raise grievances</td>
          </tr>
        </tbody>
      </table>
    </>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return renderDashboard();
      case "projects":
        return renderProjects();
      case "grievances":
        return renderGrievances();
      case "brandhp":
        return renderBrandHP();
      case "users":
        return renderUsers();
      default:
        return <div style={styles.card}>Coming soon</div>;
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>Integrated RAMP MIS & Brand HP Portal</h1>
        <p style={styles.subtitle}>
          Plain React prototype for dashboard, monitoring, grievance, and marketplace
        </p>
      </header>

      <div style={styles.container}>
        <aside style={styles.sidebar}>
          <button
            style={{ ...styles.sidebarBtn, ...(activeTab === "dashboard" ? styles.activeBtn : {}) }}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </button>
          <button
            style={{ ...styles.sidebarBtn, ...(activeTab === "projects" ? styles.activeBtn : {}) }}
            onClick={() => setActiveTab("projects")}
          >
            Project Monitoring
          </button>
          <button
            style={{ ...styles.sidebarBtn, ...(activeTab === "grievances" ? styles.activeBtn : {}) }}
            onClick={() => setActiveTab("grievances")}
          >
            Grievances
          </button>
          <button
            style={{ ...styles.sidebarBtn, ...(activeTab === "brandhp" ? styles.activeBtn : {}) }}
            onClick={() => setActiveTab("brandhp")}
          >
            Brand HP
          </button>
          <button
            style={{ ...styles.sidebarBtn, ...(activeTab === "users" ? styles.activeBtn : {}) }}
            onClick={() => setActiveTab("users")}
          >
            Users & Roles
          </button>
        </aside>

        <main style={styles.content}>{renderContent()}</main>
      </div>
    </div>
  );
}