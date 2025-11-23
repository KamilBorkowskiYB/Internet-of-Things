import React from 'react';
import mqtt from 'mqtt/dist/mqtt.min.js';

const MQTT_BROKER = "ws://localhost:9001";

const HistoryList = ({ history }) => {

  const handleDeleteHistory = () => {
    const client = mqtt.connect(MQTT_BROKER);

    client.on('connect', () => {
      client.publish('roulette/delete-history', 'delete', { qos: 1 });
      client.end();
    });

    client.on('error', (err) => {
      console.error('MQTT connection error:', err);
    });
  };

  return (
    <div>
      <div
        style={{
          height: "300px",
          overflowY: "auto",
          border: "1px solid #ddd",
          padding: "10px",
          borderRadius: "8px",
          background: "#242424"
        }}
      >
        {history.map((item, i) => (
          <div key={i} style={{
            padding: "6px 0",
            borderBottom: "1px solid #eee",
            color: "#fff"
          }}>
            <strong>{item.number}</strong> — {item.color}
          </div>
        ))}
      </div>

      <button
        onClick={handleDeleteHistory}
        style={{
          marginTop: "10px",
          padding: "8px 12px",
          fontSize: 14,
          backgroundColor: "#ff4d4f",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer"
        }}
      >
        Usuń historię
      </button>
    </div>
  );
};

export default HistoryList;
