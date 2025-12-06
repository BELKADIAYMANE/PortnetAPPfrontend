import React from 'react';
import { Button, ButtonGroup } from 'react-bootstrap';

export default function TransactionToolbar() {
  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      <h6 className="mb-0">🔧 Actions</h6>
      <ButtonGroup>
        <Button variant="success">Send</Button>
        <Button variant="primary">Pay</Button>
        <Button variant="outline-secondary" onClick={() => window.print()}>Print</Button>
      </ButtonGroup>
    </div>
  );
}
