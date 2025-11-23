import React from 'react';

const Stats = ({ stats }) => {
  if (!stats || stats.status === 'empty') {
    return (
      <div style={{
        padding: 10,
        border: "1px solid #ddd",
        borderRadius: 8,
        backgroundColor: "#242424",
        color: "#fff",
        width: 200
      }}>
        <h3>Statystyki</h3>
        <p>Brak danych</p>
      </div>
    );
  }

  return (
    <div style={{
      padding: 10,
      border: "1px solid #ddd",
      borderRadius: 8,
      backgroundColor: "#242424",
      color: "#fff",
      width: 200
    }}>
      <h3>Statystyki</h3>
      <p>Łącznie spinów: {stats.total_spins}</p>
      <p>Red: {stats.red}</p>
      <p>Black: {stats.black}</p>
      <p>Green: {stats.green}</p>
      <p>Wygrane: {stats.wins}</p>
      <p>Przegrane: {stats.losses}</p>
    </div>
  );
};

export default Stats;
