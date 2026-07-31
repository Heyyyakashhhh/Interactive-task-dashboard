// 1. DOM Element yahan le aaye
const weatherDiv = document.querySelector("#weather-widget");

export let weatherState = {
  temp: "__",
  status: "Loading....",
};

export async function getLiveWeather() {
  try {
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=26.4345&longitude=74.6255&current_weather=true",
    );
    const resData = await response.json();
    weatherState.temp = `${resData.current_weather.temperature} ${resData.current_weather_units.temperature}`;
    weatherState.status = "Ajmer";

    renderWeather(); // [FIXED] Spelling redner se render kar di
  } catch (error) {
    console.log(`error is ${error}`);
  }
}

// Ye function export nahi kiya kyunki ye sirf isi file me use ho raha hai
function renderWeather() {
  weatherDiv.textContent = `Aaj ${weatherState.status} ka temperature hai ${weatherState.temp}`;
}
