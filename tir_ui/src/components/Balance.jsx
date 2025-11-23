import React, { useState, useEffect } from 'react';
import mqtt from 'mqtt/dist/mqtt.min.js';

const MQTT_BROKER = "ws://localhost:9001";

const Balance = ({ balance }) => {
  const handleDeposit = () => {
    const client = mqtt.connect(MQTT_BROKER);

    client.on('connect', () => {
      client.publish('roulette/deposit', JSON.stringify({ amount: 250 }), { qos: 2 });
      client.end();
    });

    client.on('error', (err) => console.error('MQTT error:', err));
  };

  return (
    <div style={{
      marginBottom: 20,
      padding: 10,
      border: "1px solid #ddd",
      borderRadius: 8,
      backgroundColor: "#242424",
      color: "#fff",
      width: 200
    }}>
      <h3>Saldo</h3>
      <p style={{ fontSize: 18, margin: "8px 0" }}>{balance} TIR coins</p>
      <button
        onClick={handleDeposit}
        style={{
          padding: "8px 12px",
          fontSize: 14,
          backgroundColor: "#4caf50",
          color: "#fff",
          border: "none",
          borderRadius: 4,
          cursor: "pointer"
        }}
      >
        Dodaj 250
      </button>
    </div>
  );
};

export default Balance;
