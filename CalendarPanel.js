import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { Card } from 'react-bootstrap';
import './CalendarPanel.css'; // Custom CSS file

export default function CalendarPanel() {
  const [date, setDate] = useState(new Date());

  return (
    <Card style={{ flex: 1.5 }} className="calendar-card shadow-sm fade-in">
      <Card.Body>
        <Card.Title className="calendar-title">🗓️ Events</Card.Title>
        <Calendar
          onChange={setDate}
          value={date}
          className="custom-calendar"
        />
      </Card.Body>
    </Card>
  );
}
