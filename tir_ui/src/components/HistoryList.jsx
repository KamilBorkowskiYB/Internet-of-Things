import React from 'react';

const HistoryList = ({ history }) => {
  return (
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
          borderBottom: "1px solid #eee"
        }}>
          <strong>{item.number}</strong> — {item.color}
        </div>
      ))}
    </div>
  );
};

export default HistoryList;
