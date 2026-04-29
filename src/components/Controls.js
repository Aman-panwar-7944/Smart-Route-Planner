import React from 'react';

 
const Controls = ({ 
  setSource, 
  setDestination, 
  setTraffic, 
  onFindRoute 
}) => {

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onFindRoute();
    }
  };

  return (
    <div className="controls-group">
      {/* Input for Starting Point */}
      <div className="input-wrapper">
        <input 
          type="text" 
          placeholder="Source city..." 
          onChange={(e) => setSource(e.target.value)}
          onKeyPress={handleKeyPress}
        />
      </div>

      {/* Input for Ending Point */}
      <div className="input-wrapper">
        <input 
          type="text" 
          placeholder="Destination city..." 
          onChange={(e) => setDestination(e.target.value)}
          onKeyPress={handleKeyPress}
        />
      </div>

      {/* Traffic Level Selector */}
      <div className="select-wrapper">
        <select onChange={(e) => setTraffic(e.target.value)}>
          <option value="#2ecc71">Low Traffic</option>
          <option value="#ff7800">Medium Traffic</option>
          <option value="#e74c3c">Heavy Traffic</option>
        </select>
      </div>

      {/* Execution Button */}
      <button className="action-btn" onClick={onFindRoute}>
        Find Route
      </button>
    </div>
  );
};

export default Controls;