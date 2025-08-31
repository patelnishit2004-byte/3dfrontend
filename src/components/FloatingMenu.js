import React, { useState } from "react";
import "./FloatingMenu.css"; // Ensure you create this CSS file
import { useSelector } from "react-redux";


const FloatingMenu = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const categoryCounts = useSelector((state) => state.category);

    const categories = [
        { name: "Dining Tables", count: categoryCounts.Dinging_Table },
        { name: "Bed ", count: categoryCounts.Bed },
        { name: "Table", count: categoryCounts.Table },
        { name: "Sofas", count: categoryCounts.Sofa },
        { name: "Mattresses", count: categoryCounts.Mattress },
        { name: "Ottomans", count: categoryCounts.Ottoman },
        { name: "Tv Stands", count: categoryCounts.Tv_Stand },
    ];

    return (
        <div className="floating-menu">
            {/* Floating Button to Open/Close Menu */}
            <button className="floating-button" onClick={toggleMenu}>
                {isOpen ? "✖" : "☰"}
            </button>

            {/* Floating Menu Content */}
            {isOpen && (
                <div className="menu-content">
                    <ul>
                        {categories.map((item, index) => (
                            <li key={index}>
                                <span className="category-name">{item.name}</span>
                                <span className="category-count">{item.count}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default FloatingMenu;
