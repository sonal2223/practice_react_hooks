import React, { useState } from 'react';
import '../App.css';

const BackgroundColor = () => {

    const [bgColor, setBgColor] = useState("white");

    return (
        <div className="main-container"
             style={{ backgroundColor: bgColor }}>

            <h1>Background Color Changer</h1>

            <button
                className="btn btn-danger m-2"
                onClick={() => setBgColor("red")}>
                Red
            </button>

            <button
                className="btn btn-success m-2"
                onClick={() => setBgColor("green")}>
                Green
            </button>

            <button
                className="btn btn-primary m-2"
                onClick={() => setBgColor("blue")}>
                Blue
            </button>

        </div>
    );
};

export default BackgroundColor;