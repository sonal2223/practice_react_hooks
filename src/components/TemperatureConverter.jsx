import React, { useState } from 'react';
import '../App.css';

const TemperatureConverter = () => {

    const [celsius, setCelsius] = useState("");
    const [fahrenheit, setFahrenheit] = useState("");

    const convertTemperature = (e) => {

        const value = e.target.value;

        setCelsius(value);

        if (value === "") {
            setFahrenheit("");
        } else {
            const result = (value * 9/5) + 32;
            setFahrenheit(result.toFixed(2));
        }
    };

    return (
        <div className="temperature-container">

            <h1>Temperature Converter</h1>

            <label>Enter Temperature (Celsius):</label>

            <input
                type="number"
                className="form-control mt-2"
                placeholder="Enter Celsius"
                value={celsius}
                onChange={convertTemperature}
            />

            <h3 className="mt-4">
                Fahrenheit: {fahrenheit} °F
            </h3>

        </div>
    );
};

export default TemperatureConverter;