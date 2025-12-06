import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  defs,
  linearGradient,
} from 'recharts';
import { Card } from 'react-bootstrap';
import './ChartPanel.css'; // Custom styling

const data = [
  { name: 'Jul 26', value: 120 },
  { name: 'Jul 27', value: 160 },
  { name: 'Jul 28', value: 90 },
  { name: 'Jul 29', value: 200 },
];

export default function ChartPanel() {
  return (
    <Card style={{ flex: 3 }} className="chart-card shadow-sm fade-in me-3">
      <Card.Body>
        <Card.Title className="chart-title">📈 Transaction History</Card.Title>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#007bff" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#007bff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #ccc' }} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#007bff"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card.Body>
    </Card>
  );
}
