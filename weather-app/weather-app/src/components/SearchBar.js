import React, { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch }) {
    const [cityName, setCityName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (cityName.trim()) {
            onSearch(cityName.trim());
            setCityName('');
        }
    };

    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <input
                type="text"
                className="search-input"
                placeholder="Enter city name (e.g., London, Tokyo, New York)..."
                value={cityName}
                onChange={(e) => setCityName(e.target.value)}
            />
            <button type="submit" className="search-button">
                🔍 Search
            </button>
        </form>
    );
}

export default SearchBar;