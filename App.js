document.addEventListener("DOMContentLoaded" , ()=>{
    const cityInput = document.getElementById("city-input");
    const weatherBtn = document.getElementById("get-weather-btn");
    const weatherInfo = document.getElementById("weather-info");
    const CityNameDisplay = document.getElementById("city-name");
    const temperatureDisplay = document.getElementById("temperature");
    const descriptionDisplay = document.getElementById("description");
    const errorMsg = document.getElementById("error-msg");

    const API_KEY = "4c5447f5636debc6ab98a754da2d906d" //env variables

    weatherBtn.addEventListener("click" , async ()=>{
        const city = cityInput.value.trim();
        if(!city) return;

        //it may throw error

        try{
            const weatherData = await fetchWeatherData(city);
            displayWeatherData(weatherData);
        }catch(error){
            showError();
        }

        cityInput.value = "";

    })

    async function fetchWeatherData(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;

        const response = await fetch(url);
        console.log(typeof response);
        console.log("RESPONSE" , response);
        if(!response.ok){
            throw new Error("City not found");
        }
        const data = await response.json();
        return data;
    }

    function displayWeatherData(data){
        console.log(data);
        const {name , main , weather} = data;
        CityNameDisplay.textContent = name;
        const tempCelsius = (main.temp - 273.15).toFixed(2);
        temperatureDisplay.textContent = `${tempCelsius} °C`;
        descriptionDisplay.textContent = `Weather : ${weather[0].description}`;

        //unlock the display
        weatherInfo.classList.remove('hidden');
        errorMsg.classList.add('hidden');
        
    }

    function showError(){
        weatherInfo.classList.add("hidden");
        errorMsg.classList.remove("hidden");
        errorMsg.textContent = "City not found. Please try again.";
    }
})