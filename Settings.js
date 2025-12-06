import React from 'react';
import { Form, Card } from 'react-bootstrap';

export default function Settings() {
  return (
    <div className="p-4">
      <h2>Settings</h2>

      <Card className="p-3 mt-4 shadow-sm">
        <h5>Language</h5>
        <Form.Select>
          <option>English</option>
          <option>Français</option>
        </Form.Select>
      </Card>

      <Card className="p-3 mt-4 shadow-sm">
        <h5>Theme</h5>
        <Form.Select>
          <option>Light</option>npm install i18next react-i18next

          <option>Dark</option>
        </Form.Select>
      </Card>

      <Card className="p-3 mt-4 shadow-sm">
        <h5>Notifications</h5>
        <Form.Check type="switch" id="notifications" label="Enable notifications" />
      </Card>
    </div>
  );
}
