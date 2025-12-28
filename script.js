const apiKey = "3b36bd044fb0e69eb65bd1b484d9da51";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + "&appid=" + apiKey);
    const data = await response.json();


    if(data.cod === "404"){
        alert("City not found! Please check spelling.");
        return;
    }

    document.querySelector(".City").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    const condition = data.weather[0].main;

    if(condition === "Clouds"){
        weatherIcon.src = "cloudy.png";
    } 
    else if(condition === "Clear"){
        weatherIcon.src = "sunny.png";
    } 
    else if(condition === "Rain" || condition === "Drizzle"){
        weatherIcon.src = "rain.png";
    } 
    else if(condition === "Mist" || condition === "Haze" || condition === "Fog"){
        weatherIcon.src = "mist.png";
    } 
    else {
        weatherIcon.src = "wind.png"; 
    }

    document.querySelector(".weather").style.display = "block";
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value.trim());
});