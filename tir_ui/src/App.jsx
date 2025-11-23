import React, { useState, useEffect } from 'react';
import mqtt from 'mqtt/dist/mqtt.min.js';
import SpinButton from './components/SpinButton';
import CurrentResult from './components/CurrentResult';
import HistoryList from './components/HistoryList';
import Balance from './components/Balance';
import Stats from './components/Stats';

const MQTT_BROKER = "ws://localhost:9001";
const API_URL = "http://localhost:8000";

function App() {
  const [lastResult, setLastResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [balance, setBalance] = useState(0);
  const [stats, setStats] = useState(null);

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

  const fetchBalance = () => {
    fetch(`${API_URL}/balance`)
      .then(res => res.json())
      .then(data => setBalance(data.balance))
      .catch(err => console.error("Balance fetch error:", err));
  };

  const fetchStats = () => {
    fetch(`${API_URL}/stats`)
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Stats fetch error:", err));
  };

  useEffect(() => {
    fetchHistory();
    fetchLastResult();
    fetchBalance();
    fetchStats();
  }, []);

  useEffect(() => {
    const client = mqtt.connect(MQTT_BROKER);

    client.on('connect', () => {
      console.log('Connected to MQTT broker');
      client.subscribe('roulette/result', { qos: 2 });
      client.subscribe('roulette/delete-history', { qos: 1 });
      client.subscribe('roulette/deposit', { qos: 2 });
    });

    client.on('message', () => {
      fetchLastResult();
      fetchHistory();
      fetchBalance();
      fetchStats();
    });

    return () => client.end();
  }, []);

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      width: "100vw",
      backgroundColor: "#1a1a1a"
    }}>
      <div style={{ padding: 20 }}>
        <h1 style={{ textAlign: "center" }}>TIR Ruletka</h1>

        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ flex: 1 }}>
            <Balance balance={balance} />
            <SpinButton balance={balance}/>
            <CurrentResult result={lastResult} />

            <h2>Historia</h2>
            <HistoryList history={history} />
          </div>

          <Stats stats={stats} />
        </div>
      </div>
    </div>
  );
}

export default App;
