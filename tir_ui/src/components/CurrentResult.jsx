import React from 'react';

function CurrentResult({ result }) {
  if (!result) return <p>Brak wyniku</p>;

  return (
    <div style={{ marginTop: 20 }}>
      <p>Ostatni wynik: <strong>{result.number}</strong></p>
      <p>Kolor: <strong>{result.color}</strong></p>
    </div>
  );
}

export default CurrentResult;
