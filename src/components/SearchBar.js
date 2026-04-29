import React from 'react';

const SearchBar = ({ setSource, setDestination, setTraffic, onFindRoute }) => {
  return (
    <div className="controls">
      <input type="text" placeholder="Source" onChange={(e) => setSource(e.target.value)} />
      <input type="text" placeholder="Destination" onChange={(e) => setDestination(e.target.value)} />
      <select onChange={(e) => setTraffic(e.target.value)}>
        <option value="#2ecc71">Low Traffic</option>
        <option value="#ff7800">Medium Traffic</option>
        <option value="#e74c3c">Heavy Traffic</option>
      </select>
      <button onClick={onFindRoute}>Find Route</button>
    </div>
  );
};

export default SearchBar;