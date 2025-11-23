import React, { useState } from 'react';
import mqtt from 'mqtt/dist/mqtt.min.js';

const MQTT_BROKER = "ws://localhost:9001";

function SpinButton({ balance }) {
  const [betAmount, setBetAmount] = useState(0);
  const [betType, setBetType] = useState("color");
  const [betValue, setBetValue] = useState("red");
  const [error, setError] = useState("");

  const handleSpin = () => {
    if (betAmount > balance) {
      setError("Nie masz wystarczajacego salda");
      return;
    }
    if (betAmount == 0) {
      setError("Musisz cos postawic");
      return;
    }
    setError("");
    const client = mqtt.connect(MQTT_BROKER);

    client.on('connect', () => {
      client.publish('roulette/spin', JSON.stringify({
        bet_amount: betAmount,
        bet_type: betType,
        bet_value: betValue
      }), { qos: 2 });
      client.end();
    });
  };

  return (
    <div style={{ marginBottom: 10 }}>
      <input
        type="number"
        value={betAmount}
        onChange={(e) => setBetAmount(Number(e.target.value))}
        placeholder="Zakład"
        style={{ marginRight: 10, width: 80 }}
      />
      <select value={betType} onChange={(e) => setBetType(e.target.value)} style={{ marginRight: 10 }}>
        <option value="number">Number</option>
        <option value="color">Color</option>
      </select>
      {betType === "number" ? (
        <input
          type="number"
          value={betValue}
          onChange={(e) => setBetValue(Number(e.target.value))}
          placeholder="0-36"
          style={{ marginRight: 10, width: 60 }}
        />
      ) : (
        <select value={betValue} onChange={(e) => setBetValue(e.target.value)} style={{ marginRight: 10 }}>
          <option value="red">Red</option>
          <option value="black">Black</option>
        </select>
      )}
      <button onClick={handleSpin} style={{ padding: "6px 12px", cursor: "pointer" }}>
        Zakręć ruletką
      </button>
      {error && <div style={{ color: "red", marginTop: 5 }}>{error}</div>}
    </div>
  );
}

export default SpinButton;
