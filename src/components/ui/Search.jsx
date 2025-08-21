import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function Search({ onSelect }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const containerRef = useRef(null);
    const debounceRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setResults([]);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Fetch results with debounce
    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current);

        if (query.length > 2) {
            debounceRef.current = setTimeout(async () => {
                setLoading(true);
                try {
                    const res = await axios.get(
                        "https://nominatim.openstreetmap.org/search",
                        {
                            params: {
                                q: query,
                                format: "json",
                                addressdetails: 1,
                                limit: 5,
                            },
                        }
                    );
                    setResults(res.data);
                } catch (err) {
                    console.error(err);
                }
                setLoading(false);
            }, 500);
        } else {
            setResults([]);
        }
    }, [query]);

    const handleSelect = (place) => {
        setQuery(place.display_name); // keeps the text in input
        setResults([]);               // hide dropdown
        if (onSelect) onSelect(place); // send data to CreateTrip
    };

    const handleKeyDown = (e) => {
        if (e.key === "ArrowDown") {
            setActiveIndex((prev) => (prev + 1) % results.length);
        } else if (e.key === "ArrowUp") {
            setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
        } else if (e.key === "Enter" && activeIndex >= 0) {
            handleSelect(results[activeIndex]);
        }
    };

    return (
        <div ref={containerRef} className="relative w-full max-w-md">
            <div className="relative">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search for a place..."
                    className="w-full p-3 pr-10 rounded-md border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
                <span className="absolute right-3 top-3 text-gray-500 pointer-events-none">
                    ▼
                </span>
            </div>

            {loading && (
                <div className="absolute right-10 top-3 text-gray-400"></div>
            )}

            {results.length > 0 && (
                <ul className="absolute z-10 w-full bg-white border border-gray-300 mt-1 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {results.map((place, idx) => (
                        <li
                            key={place.place_id}
                            onClick={() => handleSelect(place)}
                            className={`px-4 py-2 cursor-pointer hover:bg-blue-100 ${idx === activeIndex ? "bg-blue-100" : ""
                                }`}
                        >
                            {place.display_name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
