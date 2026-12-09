
import React, { useState, useEffect } from "react";
import "./index.css";

function App() {
    const [output, setOutput] = useState("");

    // Handle alphabet button click
    const handleKeyClick = (letter) => {
        setOutput((prevOutput) => prevOutput + letter);
    };

    // Handle Backspace button
    const handleBackspace = () => {
        setOutput((prevOutput) => prevOutput.slice(0, -1));
    };

    // Handle physical keyboard input
    useEffect(() => {
        const handleKeyDown = (event) => {
            const key = event.key;

            // Append alphabet letters A-Z
            if (/^[a-zA-Z]$/.test(key)) {
                setOutput((prevOutput) => prevOutput + key.toUpperCase());
            }

            // Remove last character on Backspace
            if (key === "Backspace") {
                setOutput((prevOutput) => prevOutput.slice(0, -1));
            }
        };

        // Register keyboard event listener
        window.addEventListener("keydown", handleKeyDown);

        // Cleanup event listener
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    // Generate alphabet letters
    const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    return (
        <div className="app-container">
            <div className="keyboard-card">

                {/* Heading */}
                <div className="header">
                    <h1>Alphabet Buttons</h1>
                    <p>Click letters (or use your keyboard) to build text.</p>
                </div>

                {/* Output Display */}
                <div className="output">
                    {output ? output : "Your text will appear here..."}
                </div>

                {/* Keyboard Keys */}
                <div className="keyboard">
                    {/* Backspace */}
                    <button
                        type="button"
                        className="key backspace"
                        onClick={handleBackspace}
                    >
                        Backspace
                    </button>
                    {alphabets.map((letter) => (
                        <button
                            type="button"
                            className="key"
                            key={letter}
                            onClick={() => handleKeyClick(letter)}
                        >
                            {letter}
                        </button>
                    ))}


                </div>

            </div>
        </div>
    );
}

export default App;
