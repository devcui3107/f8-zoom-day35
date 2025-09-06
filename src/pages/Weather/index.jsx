import { useState } from "react";
import styles from "./Weather.module.scss";

function Weather() {
  const [selectedCity, setSelectedCity] = useState("hcm");
  const [currentCity, setCurrentCity] = useState({
    city: "TP.HCM",
    temp: 32,
    weather: "Có mây",
    humidity: 78,
  });

  const weatherData = {
    hanoi: { city: "Hà Nội", temp: 28, weather: "Nắng", humidity: 65 },
    hcm: { city: "TP.HCM", temp: 32, weather: "Có mây", humidity: 78 },
    danang: { city: "Đà Nẵng", temp: 30, weather: "Mưa nhẹ", humidity: 82 },
  };

  // Function Support
  const getCurrentCity = (e) => {
    setSelectedCity(e.target.value);

    const objCurrentCity = weatherData[e.target.value];
    setCurrentCity(objCurrentCity);
  };

  const handleSubmit = (e, currentCity) => {
    e.preventDefault();

    // Xử lý random lại nhiệt độ và độ ẩm (±5 độ/%).
    const updatedCity = {
      ...currentCity,
      temp: currentCity.temp + (Math.floor(Math.random() * 11) - 5),
      humidity: currentCity.humidity + (Math.floor(Math.random() * 11) - 5),
    };

    setCurrentCity(updatedCity);
  };

  const handleIconWeather = (str) => {
    const icons = {
      Nắng: "☀️",
      "Có mây": "🌤️",
      "Mưa nhẹ": "🌧️",
    };

    return icons[str] || 0;
  };

  return (
    <main>
      <h1>Weather PAGE</h1>
      <div className={styles.weather}>
        {currentCity && (
          <>
            <div className={styles.weatherCard}>
              <div className={styles.weatherIcon}>
                {handleIconWeather(currentCity.weather)}
              </div>
              <div className={styles.weatherInfo}>
                <div className={styles.weatherCity}>{currentCity.city}</div>
                <div className={styles.weatherTemp}>{currentCity.temp}°C</div>
                <div className={styles.weatherStatus}>
                  {currentCity.weather}
                </div>
                <div className={styles.weatherHumidity}>
                  Độ ẩm: {currentCity.humidity}%
                </div>
              </div>
            </div>

            <div className={styles.weatherControls}>
              <label htmlFor="city" className={styles.weatherLabel}>
                Chọn thành phố:
              </label>
              <form
                className={styles.weatherForm}
                onSubmit={(e) => handleSubmit(e, currentCity)}
              >
                <select
                  value={selectedCity}
                  id="city"
                  className={styles.weatherSelect}
                  onChange={(e) => getCurrentCity(e, currentCity)}
                >
                  <option value="hanoi">Hà Nội</option>
                  <option value="hcm">TP.HCM</option>
                  <option value="danang">Đà Nẵng</option>
                </select>
                <button className={styles.weatherRefresh}>Làm mới</button>
              </form>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Weather;
