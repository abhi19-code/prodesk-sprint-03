const API_KEY = "82b4165ff200c3ab90ba64ddd588a59b";

async function getWeather(cityName){

    let city;

    if(cityName){
        city = cityName;
    }else{
        city = document.getElementById("cityInput").value;
    }

    const error = document.getElementById("error");
    error.textContent = "";

    if(city === ""){
        error.textContent = "Please enter a city name";
        return;
    }

    const savedData = localStorage.getItem(city);

    if(savedData){

        const parsedData = JSON.parse(savedData);

        if(Date.now() - parsedData.time < 600000){

            showWeather(parsedData.weather);
            return;
        }
    }

    try{

        const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        if(data.cod != 200){
            throw new Error("City not found");
        }

        localStorage.setItem(city, JSON.stringify({
            weather:data,
            time:Date.now()
        }));

        showWeather(data);

    }
    catch(err){

        error.textContent = "City not found. Please try again.";
    }
}

function showWeather(data){

    document.getElementById("city").textContent =
    data.name;

    document.getElementById("temp").textContent =
    data.main.temp + " °C";

    document.getElementById("condition").textContent =
    data.weather[0].main;

    document.getElementById("humidity").textContent =
    "Humidity: " + data.main.humidity + "%";

    document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    changeBackground(data.weather[0].main);
}

function changeBackground(weather){

    if(weather === "Clear"){
        document.body.style.background = "#f4b26b";
    }
    else if(weather === "Rain"){
        document.body.style.background = "#5c6bc0";
    }
    else if(weather === "Clouds"){
        document.body.style.background = "#90a4ae";
    }
    else{
        document.body.style.background = "#4fc3f7";
    }
}

navigator.geolocation.getCurrentPosition(

    async function(position){

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try{

            const url =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

            const response = await fetch(url);

            const data = await response.json();

            showWeather(data);

        }
        catch(error){

            getWeather("London");
        }
    },

    function(){

        getWeather("London");
    }

);