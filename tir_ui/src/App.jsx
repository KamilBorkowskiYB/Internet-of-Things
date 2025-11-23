import React, { useState, useEffect } from 'react';
import mqtt from 'mqtt/dist/mqtt.min.js';
import SpinButton from './components/SpinButton';
import CurrentResult from './components/CurrentResult';
import HistoryList from './components/HistoryList';

const MQTT_BROKER = "ws://localhost:9001";
const API_URL = "http://localhost:8000";

function App() {
  const [lastResult, setLastResult] = useState(null);
  const [history, setHistory] = useState([]);

  const fetchHistory = () => {
    fetch(`${API_URL}/history`)
      .then(res => res.json())
      .then(data => setHistory(data.reverse()))
      .catch(err => console.error("History fetch error:", err));
  };

  const fetchLastResult = () => {
    fetch(`${API_URL}/last`)
      .then(res => res.json())
      .then(data => setLastResult(data))
      .catch(err => console.error("Last result fetch error:", err));
  };

  useEffect(() => {
    fetchHistory();
    fetchLastResult();
  }, []);

  useEffect(() => {
    const client = mqtt.connect(MQTT_BROKER);

    client.on('connect', () => {
      console.log('Connected to MQTT broker');
      client.subscribe('roulette/result', { qos: 2 });
    });

    client.on('message', () => {
      fetchLastResult();
      fetchHistory();
    });

    return () => client.end();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Ruletka</h1>

      <SpinButton />
      <CurrentResult result={lastResult} />

      <h2>Historia</h2>
      <HistoryList history={history} />
    </div>
  );
}

export default App;
