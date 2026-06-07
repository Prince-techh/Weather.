console.log("Script Loaded");
document.getElementById("fetchWeather").addEventListener("click", ()=> {

    console.log("Button Clicked");
    let city = document.getElementById('cityInput').value;
    let BASE_URL = `https://wttr.in/${city}?format=j1`;
    fetchWeather(BASE_URL);
})

let fetchWeather = async (url)=> {
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);
    document.getElementById("cityName").innerText = `City : ${data.nearest_area[0].areaName[0].value}`;
    document.getElementById("temperature").innerText = `Temperature : ${data.current_condition[0].temp_C}°C`;
    document.getElementById("Humidity").innerText = `Humidity : ${data.current_condition[0].humidity}%`;
    document.getElementById("condition").innerText = `Condition : ${data.current_condition[0].weatherDesc[0].value}`;
}

