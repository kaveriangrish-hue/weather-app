import React, { useState } from 'react';

import "./Weather.css"

const Weather = () => {

    const [city, setCity] = useState("");
    const [data, setData] = useState("")

    let ApiKey = "3623e3b6a2391f6cf8b65fce9e0f5c99";

    async function getWeather() {

        if (city === "") {
            alert("please enter a valid city");
            return;
        }

        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${ApiKey}&units=metric`);

            if (!response.ok) {
                alert("Not valid city");
                return;
            }

            const result = await response.json();
            setData(result);
            // setCity("");
            // console.log(result);
        }

        catch (error) {
            alert("Wrong");
        }
    }
    return (
        <div className='Weather-main'>
            <h1>Weather Application</h1>

            <input type="text" className='Weather-input' placeholder='Enter the city' value={city} onChange={(e) => setCity(e.target.value)} /><br />

            <button onClick={getWeather} className='Weather-btn'>Search</button>

            {data && (
                <div className="weather-info">
                    <img
                        src={`https://openweathermap.org/img/w/${data.weather[0].icon}.png`}alt="weather icon"/>
                    <div className="temperature">
                        {data.main.temp}°C
                    </div>
                    <div className="details">
                        Humidity: {data.main.humidity}%
                    </div>
                    <div className="details">
                        Wind Speed: {data.wind.speed} km/h
                    </div>
                </div>
            )}
        </div>


    );
}

export default Weather;
