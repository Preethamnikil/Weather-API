const search = document.getElementById('search');

const searchbtn = document.getElementById('searchbtn');

const location1 = document.getElementById('location');

const date = document.getElementById('date');

const time = document.getElementById('time');

const weathericon = document.getElementById('weather-icon');

const temperature = document.getElementById('temperature');

const weathercondition = document.getElementById('weather-condition');

const humidityvalue = document.getElementById('humidity-value');

const windspeedvalue = document.getElementById('windspeed-value');

const feelslike = document.getElementById('feelslike-value');

const backgrounddisplay = document.querySelector(".app-container")

console.log(search);
console.log(searchbtn);
console.log(location1);
console.log(backgrounddisplay);

async function handlesearch(){
    const searchtxt = search.value.trim();

    if(searchtxt === ""){
        alert("Enter City Name");
    }else{
        
       const apikey = "263eb8b85ae439540559989488e69d46";

         const url =
        "https://api.openweathermap.org/data/2.5/weather?q="
         + searchtxt +
         "&units=metric" +
         "&appid="
         + apikey;

           console.log(url);

           const response = await fetch(url);

           if (response.status !== 200) {

              alert("City Not Found");

         return;
     }

           console.log(response);

           const data = await response.json();

           console.log(data);

           console.log(data.name);

           console.log(data.main.temp);

           console.log(data.main.humidity);

           console.log(data.wind.speed);

           console.log(data.weather[0].main);

           location1.innerText = data.name;

           temperature.innerText = data.main.temp + "°C";

           humidityvalue.innerText = data.main.humidity + "%";

           windspeedvalue.innerText = data.wind.speed + " km/h";
           
           feelslike.innerText = data.main.feels_like;
           

           const weathermain = data.weather[0].main;

           weathercondition.innerText = weathermain;

           if (weathermain === "Clear") {

                weathericon.innerText = "☀️";

            } else if (weathermain === "Clouds") {

                weathericon.innerText = "☁️";
                

            } else if (weathermain === "Rain") {

                weathericon.innerText = "🌧️";

            } else if (weathermain === "Mist") {

                 weathericon.innerText = "🌫️";

            } else {

                  weathericon.innerText = "🌤️";

            }

            backgrounddisplay.classList.remove( "sunny", "cloudy", "rainy",   "night");

            if (weathermain === "Clear") {

                 backgrounddisplay.classList.add("sunny");

            } else if (weathermain === "Clouds") {

                  backgrounddisplay.classList.add("cloudy");

            } else if (weathermain === "Rain") {

                  backgrounddisplay.classList.add("rainy");

            } else {

                 backgrounddisplay.classList.add("night");
       }

console.log(weathermain);
    }
    
}

searchbtn.addEventListener('click' , () =>{
     handlesearch();
});

search.addEventListener("keydown", (event) => {

    if(event.key === "Enter"){

        handlesearch();

    }

});


function updateClock() {

    const now = new Date();

    date.innerText = now.toLocaleDateString();

    time.innerText = now.toLocaleTimeString();

}
updateClock();
setInterval(updateClock, 1000);

async function getCurrentLocationWeather() {

    navigator.geolocation.getCurrentPosition(
        async (position) => {

            const lat = position.coords.latitude;

            const lon = position.coords.longitude;

            const apikey = "263eb8b85ae439540559989488e69d46";

            const url =
                "https://api.openweathermap.org/data/2.5/weather?lat="
                + lat
                + "&lon="
                + lon
                + "&units=metric&appid="
                + apikey;

            const response = await fetch(url);

            const data = await response.json();

            console.log(data);

            location1.innerText = data.name;

            temperature.innerText = data.main.temp + "°C";

            humidityvalue.innerText = data.main.humidity + "%";

            windspeedvalue.innerText = data.wind.speed + " km/h";

            feelslike.innerText = data.main.feels_like + "°C";

            weathercondition.innerText = data.weather[0].main;

            const weathermain = data.weather[0].main;

if (weathermain === "Clear") {

    weathericon.innerText = "☀️";

} else if (weathermain === "Clouds") {

    weathericon.innerText = "☁️";

} else if (weathermain === "Rain") {

    weathericon.innerText = "🌧️";

} else if (weathermain === "Mist") {

    weathericon.innerText = "🌫️";

} else {

    weathericon.innerText = "🌤️";

}

backgrounddisplay.classList.remove(
    "sunny",
    "cloudy",
    "rainy",
    "night"
);

if (weathermain === "Clear") {

    backgrounddisplay.classList.add("sunny");

} else if (weathermain === "Clouds") {

    backgrounddisplay.classList.add("cloudy");

} else if (weathermain === "Rain") {

    backgrounddisplay.classList.add("rainy");

} else {

    backgrounddisplay.classList.add("night");

}

        },
        (error) => {
            alert("Location access denied");
        }
    );

}

getCurrentLocationWeather();