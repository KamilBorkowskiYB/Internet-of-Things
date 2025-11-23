import React from 'react';
import mqtt from 'mqtt/dist/mqtt.min.js';

const MQTT_BROKER = "ws://localhost:9001";

function SpinButton() {
  const handleSpin = () => {
    const client = mqtt.connect(MQTT_BROKER);
    client.on('connect', () => {
      client.publish('roulette/spin', 'go', { qos: 2 });
      client.end();
    });
  };

  return (
    <button onClick={handleSpin} style={{ padding: 10, fontSize: 16 }}>
      Zakręć ruletką
    </button>
  );
}

export default SpinButton;
