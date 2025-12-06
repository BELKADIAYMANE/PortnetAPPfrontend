import React from "react";
import { Nav } from "react-bootstrap";
import { House, FileText, Gear, Bank, BoxArrowRight } from "react-bootstrap-icons";

export default function Sidebar() {
  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated"); // clear login session
    window.location.href = "/"; // redirect to login page
  };

  return (
    <div
      style={{
        backgroundColor: "#2B315E",
        color: "white",
        width: "250px",
        height: "100vh",
        padding: "1.5rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <h4 className="mb-4">PortNet</h4>
        <Nav defaultActiveKey="/dashboard" className="flex-column">
          <Nav.Link href="/dashboard" className="text-white mb-2">
            <House className="me-2" /> Dashboard
          </Nav.Link>
          <Nav.Link href="/transactions" className="text-white mb-2">
            <FileText className="me-2" /> Transactions
          </Nav.Link>
          <Nav.Link href="/settings" className="text-white mb-2">
            <Gear className="me-2" /> Settings
          </Nav.Link>
          <Nav.Link href="/partner-banks" className="text-white mb-2">
            <Bank className="me-2" /> Partner Banks
          </Nav.Link>
        </Nav>
      </div>

      {/* ✅ Logout button at bottom */}
      <div style={{ borderTop: "1px solid #444", paddingTop: "1rem" }}>
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#e63946",
            color: "white",
            border: "none",
            width: "100%",
            padding: "10px",
            borderRadius: "5px",
            fontWeight: "bold",
          }}
        >
          <BoxArrowRight className="me-2" />
          Logout
        </button>
      </div>
    </div>
  );
}
