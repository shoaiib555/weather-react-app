import "./App.css";
import { FaSearch } from "react-icons/fa";
import React, { useState } from "react";
import weatherImg from "../src/assets/weather_img.png";
import { WiHumidity } from "react-icons/wi";
import { FiWind } from "react-icons/fi";
import { WiBarometer } from "react-icons/wi";
import { MdVisibility } from "react-icons/md";

const App = () => {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const [inputcity, setInputCity] = useState("");
  const [weatherObject, setWeatherObject] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    const url = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${inputcity}&appid=${apiKey}`;
    e.preventDefault();
    if (!inputcity) return;
    setError("");
    try {
      const response = await fetch(url);
      const Data = await response.json();
      if (response.ok) {
        setWeatherObject(Data);
        setInputCity("");
      } else {
        setError("Please enter a correct City Name!");
      }
    } catch (error) {
      console.log("There is a network error ", error);
    }
  };
  return (
    <div className="min-h-dvh w-full bg-gray-500 flex justify-center items-center p-3">
      <div className="bg-linear-to-br from-slate-950 to-emerald-950 w-full max-w-[420px] px-4 sm:px-5 py-7 sm:py-8 rounded-xl shadow-2xl shadow-gray-800">
        <h1 className="text-amber-400 text-xl sm:text-3xl custom-font tracking-wider font-semibold text-center mb-8 sm:mb-10">
          Weather Forecast
        </h1>
        <form onSubmit={handleSubmit}>
          <div className="flex gap-2 sm:gap-5 px-3">
            <input
              type="text"
              placeholder="Enter your city name"
              value={inputcity}
              onChange={(e) => setInputCity(e.target.value)}
              className="w-full bg-amber-50 px-4 py-0 sm:py-1 rounded-full border-2 border-amber-400 outline-0 text-sm sm:text-lg"
            />

            <button
              type="submit"
              className="bg-amber-50 p-2 flex justify-center items-center rounded-full border-2  border-amber-400 hover:scale-103 active:scale-95 hover:bg-amber-50/10"
            >
              <FaSearch className=" text-xl text-amber-400" />
            </button>
          </div>
          {/* error */}
          <div className="min-h-[20px] mt-2 ml-5">
            {error && (
              <p className="text-red-600 text-xs sm:text-sm tracking-wider">
                {error}
              </p>
            )}
          </div>
        </form>
        {/* weather image */}
        <div className="mt-2 sm:mt-4 mb-2">
          <img
            src={weatherImg}
            alt="weather condition icon"
            className="mx-auto w-full max-w-40 sm:max-w-46"
          />
        </div>
        {/* temp & city */}
        <div>
          <h1 className="text-amber-100 text-2xl sm:text-4xl font-bold text-center custom-font">
            {weatherObject
              ? `${Math.round(weatherObject.main.temp)} °C`
              : "--°C"}
          </h1>
          <h3 className="text-amber-400 text-xl sm:text-2xl font-semibold custom-font tracking-wider text-center mt-2">
            {weatherObject ? weatherObject.name : "--City"}
          </h3>
        </div>
        {/*matrics*/}
        <div className="bg-black/22 border-1 border-black/20 mt-5 sm:mt-9 p-3 sm:p-4 -mb-2 rounded-xl hover:bg-black/30">
          {/* humidity */}
          <div className="flex justify-between">
            <div className="flex">
              <WiHumidity className="h-9 w-9 text-slate-50" />
              <div className="flex flex-col">
                <p className="text-slate-50 text-xs sm:text-sm">
                  {weatherObject ? `${weatherObject.main.humidity} %` : "--%"}
                </p>
                <p className="text-slate-50 text-xs sm:text-sm tracking-wide">
                  Humidity
                </p>
              </div>
            </div>
            {/* wind-speed  */}
            <div className="flex gap-2">
              <FiWind className="h-8 w-8 text-slate-50" />
              <div className="flex flex-col ">
                <p className="text-slate-50 text-xs sm:text-sm tracking-wide">
                  {weatherObject
                    ? `${Math.round(weatherObject.wind.speed * 3.6)} km/h`
                    : "--km/h"}
                </p>
                <p className="text-slate-50 text-xs sm:text-sm tracking-wide">
                  Wind Speed
                </p>
              </div>
            </div>
          </div>
          {/* pressure */}
          <div className="flex justify-between mt-3 sm:mt-4">
            <div className="flex">
              <WiBarometer className="h-9 w-9 text-slate-50 text-left" />
              <div className="flex flex-col">
                <p className="text-slate-50 text-xs sm:text-sm">
                  {weatherObject
                    ? `${weatherObject.main.pressure} hPa`
                    : "--hPa"}
                </p>
                <p className="text-slate-50 text-xs sm:text-sm tracking-wide">
                  Pressure
                </p>
              </div>
            </div>
            {/* visibility */}
            <div className="flex gap-2 mr-6">
              <MdVisibility className="h-6 w-6 text-slate-50" />
              <div className="flex flex-col ">
                <p className="text-slate-50 text-xs sm:text-sm tracking-wide">
                  {weatherObject
                    ? `${Math.round(weatherObject.visibility / 1000)} km`
                    : "--km"}
                </p>
                <p className="text-slate-50 text-xs sm:text-sm tracking-wide">
                  Visibility
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
