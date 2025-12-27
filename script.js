const apiKey = "13b0763ee7a81cea772399818406d8b1";

const button = document.getElementById("getWeatherBtn");
const input = document.getElementById("cityInput");
const result = document.getElementById("weatherResult");

// Function to fetch weather
function getWeather() {
  const city = input.value.trim();

  if (city === "") {
    result.innerHTML = " Please type a city name to get the weather!";
    return;
  }

  result.innerHTML = " Loading weather...";

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
      if (data.cod === "404") {
        result.innerHTML = " City not found. Check spelling and try again!";
        return;
      }

      const temp = data.main.temp;
      const description = data.weather[0].description;
      const iconCode = data.weather[0].icon;
      const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

      result.innerHTML = `
        <h2>${data.name}</h2>
        <img src="${iconUrl}" alt="Weather icon">
        <p> Temperature: ${temp}</p>
        <p> Condition: ${description}</p>
        <p>PRO Weather gives you accurate info instantly!</p>
      `;
    })
    .catch(error => {
      result.innerHTML = " Error fetching data. Check your internet or API key.";
      console.error(error);
    });
}

// Click button
button.addEventListener("click", getWeather);

// Enter key support
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    getWeather();
  }
});
