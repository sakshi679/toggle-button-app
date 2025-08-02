import React, { useState } from 'react';

function ToggleButton({ label }) {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => setIsOn(prev => !prev);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      {label && <span style={{ marginRight: '10px', fontWeight: 'bold' }}>{label}</span>}
      <button
        onClick={toggle}
        style={{
          color: 'white',
          backgroundColor: isOn ? 'green' : 'red',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        {isOn ? 'ON' : 'OFF'}
      </button>
    </div>
  );
}

export default ToggleButton;
