import React from 'react';
import { Navbar, Container, Form, Image } from 'react-bootstrap';

export default function Topbar() {
  return (
    <Navbar bg="white" expand="lg" className="mb-3 px-3 shadow-sm">
      <Container fluid className="justify-content-between align-items-center">

        {/* Left Side - Title */}
        <Navbar.Brand className="fw-bold">
          Letter of Credit – Import
        </Navbar.Brand>

        {/* Center - PortNet Logo */}
        <div className="position-absolute start-50 translate-middle-x">
          <Image
            src="https://www.portnet.ma/documents/d/portail-federateur/portnetdigitalservices-png-1?download=true"
            alt="PortNet Logo"
            style={{ height: "50px", objectFit: "contain" }}
          />
        </div>

        {/* Right Side - Language + Profile */}
        <div className="d-flex align-items-center gap-3">
          <Form.Select size="sm" style={{ width: '120px' }}>
            <option>English</option>
            <option>Français</option>
          </Form.Select>
          
          <Image
            src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
            roundedCircle
            style={{ width: "40px", height: "40px", objectFit: "cover" }}
          />
        </div>

      </Container>
    </Navbar>
  );
}
