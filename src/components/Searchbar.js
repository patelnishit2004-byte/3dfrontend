import React, { useState, useEffect } from "react";
import "./SearchBar.css";

const SearchBar = ({ handleSearch }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [ setPlaceholderText] = useState("");

    const suggestions =["Tabel","Chair","sofa","Bed","Wardrobe","Dining Table","Coffee Table","Bookshelf"];

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setPlaceholderText(`Search "${suggestions[index]}"`);
            index = (index + 1) % suggestions.length;
        }, 3000);
        return () => clearInterval(interval);
    }, );

    const handleInputChange = (event) => {
        const value = event.target.value;
        setSearchTerm(value);
        handleSearch(value);  // Pass search term to Home component
    };

    return (
        <div className="search-container">
            <input
                type="text"
                placeholder='Search Furniture....'
                value={searchTerm}
                onChange={handleInputChange}
                className="search-bar"
            />
            <button className="search-btn" onClick={() => setSearchTerm("")}>
                ✅
            </button>
        </div>
    );
};

export default SearchBar;
