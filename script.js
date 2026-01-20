// 🔹 Enter key handler
function handleEnter(event) {
  if (event.key === 'Enter') {
    getWeather();
  }
}

// 🔹 Your OpenWeatherMap API Key (replace with your actual key)
const apiKey = "41ca5347ceb5760169249023e2ee43fe"; // <-- Replace this

// 🔹 Get weather by city name
function getWeather() {
  const city = document.getElementById("city").value;
  const result = document.getElementById("result");
  const loader = document.getElementById("loader");

  if (!city) {
    result.innerHTML = "❗ Please enter a city name";
    return;
  }

  loader.style.display = "block";
  result.innerHTML = "";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      loader.style.display = "none";

      if (data.cod === 200) {
        const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        result.innerHTML = `
          <h3>📍 ${data.name}, ${data.sys.country}</h3>
          <img src="${iconUrl}" alt="weather icon">
          <p>🌡 Temperature: ${data.main.temp} °C</p>
          <p>🌤 ${data.weather[0].description}</p>
        `;
      } else {
        result.innerHTML = "❗ City not found";
      }
    })
    .catch(() => {
      loader.style.display = "none";
      result.innerHTML = "❗ Error fetching weather";
    });
}

// 🔹 Get weather by user's location
function getLocationWeather() {
  const result = document.getElementById("result");
  const loader = document.getElementById("loader");

  if (!navigator.geolocation) {
    result.innerHTML = "❌ Geolocation not supported";
    return;
  }

  loader.style.display = "block";
  result.innerHTML = "";

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

      fetch(url)
        .then((res) => res.json())
        .then((data) => {
          loader.style.display = "none";

          if (data.cod === 200) {
            const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            result.innerHTML = `
              <h3>📍 ${data.name}, ${data.sys.country}</h3>
              <img src="${iconUrl}" alt="weather icon">
              <p>🌡 Temperature: ${data.main.temp} °C</p>
              <p>🌤 ${data.weather[0].description}</p>
            `;
          } else {
            result.innerHTML = "❗ Unable to fetch weather";
          }
        })
        .catch(() => {
          loader.style.display = "none";
          result.innerHTML = "❗ Error fetching weather";
        });
    },
    () => {
      loader.style.display = "none";
      result.innerHTML = "❌ Location permission denied";
    }
  );
}

// 🔹 Toggle dark/light mode
function toggleMode() {
  document.body.classList.toggle("dark");
}
