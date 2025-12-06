import React from 'react';
import { Table, Badge } from 'react-bootstrap';

export default function TransactionTable() {
  return (
    <div className="bg-white p-3 rounded shadow-sm">
      <h6 className="mb-3">📋 Transactions</h6>
      <Table striped bordered hover className="table-hover">
        <thead>
          <tr>
            <th>Ref</th>
            <th>Importer</th>
            <th>Bank</th>
            <th>Status</th>
            <th>Last Update</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>LC2025-001</td>
            <td>Morocco Trade Co</td>
            <td>BMCE</td>
            <td><Badge bg="success">Live</Badge></td>
            <td>30 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-002</td>
            <td>AgroExport</td>
            <td>AWB</td>
            <td><Badge bg="warning" text="dark">Pending</Badge></td>
            <td>28 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-003</td>
            <td>Global Imports Ltd</td>
            <td>CIH</td>
            <td><Badge bg="danger">Rejected</Badge></td>
            <td>25 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-004</td>
            <td>Atlas Foods</td>
            <td>SGMB</td>
            <td><Badge bg="info" text="dark">Processing</Badge></td>
            <td>24 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-005</td>
            <td>North Africa Trading</td>
            <td>BMCI</td>
            <td><Badge bg="primary">Completed</Badge></td>
            <td>20 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-006</td>
            <td>Sahara Exports</td>
            <td>Attijari</td>
            <td><Badge bg="success">Live</Badge></td>
            <td>30 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-007</td>
            <td>Casablanca Traders</td>
            <td>BMCE</td>
            <td><Badge bg="warning" text="dark">Pending</Badge></td>
            <td>29 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-008</td>
            <td>Med Export</td>
            <td>CIH</td>
            <td><Badge bg="info" text="dark">Processing</Badge></td>
            <td>27 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-009</td>
            <td>Oceanic Imports</td>
            <td>SGMB</td>
            <td><Badge bg="danger">Rejected</Badge></td>
            <td>26 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-010</td>
            <td>Atlas Foods</td>
            <td>BMCI</td>
            <td><Badge bg="primary">Completed</Badge></td>
            <td>23 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-011</td>
            <td>Maghreb Traders</td>
            <td>AWB</td>
            <td><Badge bg="success">Live</Badge></td>
            <td>22 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-012</td>
            <td>Desert Exporters</td>
            <td>Attijari</td>
            <td><Badge bg="warning" text="dark">Pending</Badge></td>
            <td>21 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-013</td>
            <td>Global Supply Co</td>
            <td>BMCE</td>
            <td><Badge bg="info" text="dark">Processing</Badge></td>
            <td>20 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-014</td>
            <td>North Africa Trading</td>
            <td>CIH</td>
            <td><Badge bg="primary">Completed</Badge></td>
            <td>19 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-015</td>
            <td>Sunrise Exports</td>
            <td>BMCI</td>
            <td><Badge bg="danger">Rejected</Badge></td>
            <td>18 Jul 2025</td>
          </tr>
          {/* Additional 10 transactions */}
          <tr>
            <td>LC2025-016</td>
            <td>Casablanca Logistics</td>
            <td>AWB</td>
            <td><Badge bg="success">Live</Badge></td>
            <td>17 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-017</td>
            <td>North Coast Traders</td>
            <td>CIH</td>
            <td><Badge bg="warning" text="dark">Pending</Badge></td>
            <td>16 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-018</td>
            <td>Atlas Global</td>
            <td>BMCE</td>
            <td><Badge bg="info" text="dark">Processing</Badge></td>
            <td>15 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-019</td>
            <td>Maghreb Exporters</td>
            <td>BMCI</td>
            <td><Badge bg="danger">Rejected</Badge></td>
            <td>14 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-020</td>
            <td>Desert Traders</td>
            <td>Attijari</td>
            <td><Badge bg="primary">Completed</Badge></td>
            <td>13 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-021</td>
            <td>Global Harvest</td>
            <td>SGMB</td>
            <td><Badge bg="success">Live</Badge></td>
            <td>12 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-022</td>
            <td>Morocco Exporters</td>
            <td>CIH</td>
            <td><Badge bg="warning" text="dark">Pending</Badge></td>
            <td>11 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-023</td>
            <td>Sunrise Traders</td>
            <td>BMCE</td>
            <td><Badge bg="info" text="dark">Processing</Badge></td>
            <td>10 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-024</td>
            <td>Oceanic Logistics</td>
            <td>BMCI</td>
            <td><Badge bg="primary">Completed</Badge></td>
            <td>09 Jul 2025</td>
          </tr>
          <tr>
            <td>LC2025-025</td>
            <td>Maghreb Supply Co</td>
            <td>Attijari</td>
            <td><Badge bg="danger">Rejected</Badge></td>
            <td>08 Jul 2025</td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}
