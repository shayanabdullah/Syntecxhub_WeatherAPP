document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.querySelector(".city-input");
  const searchBtn = document.querySelector(".search-btn");
  const currentLocation = document.querySelector(".country-txt");
  const currentDateTxt = document.querySelector(".current-date-txt");
  const cityTemp = document.querySelector(".temp-txt");
  const weatherIcon = document.querySelector(".weather-img");
  const humidityValue = document.querySelector(".humidity-value-txt");
  const weatherCondition = document.querySelector(".condition-txt");
  const windValue = document.querySelector(".wind-value-txt");
  const forecastItemsContainer = document.querySelector(".forecast-item-box");

const searchCitySection =  document.querySelector(".search-city");
const weatherInfoSection =  document.querySelector(".weather-info");
const notFoundSec =  document.querySelector(".not-found");
  // api key and url
  const apiKey = 'a839f1962ef2680537bf0d7cadd3db29';

 async function getFetchData(endpoint, city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/${endpoint}?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(apiUrl);
  const data = await response.json();

  console.log("API response:", data); // 👈 important
  return data;

}

function getWeatherIcon (id) {
if (id <= 232) return  'thunderstorm.svg' 
if (id <= 321) return  'drizzle.svg' 
if (id <= 531) return  'rain.svg' 
if (id <= 622) return  'snow.svg' 
if (id <= 781) return  'atmosphere.svg' 
if (id <= 800) return  'clear.svg' 
else return 'clouds.svg'
}


 async function fetchWeather (city) {
  const weatherData = await getFetchData('weather', city)

if (weatherData.cod != "200"){
showDisplaySection(notFoundSec)
return
}
function getCurrentDay () {
const  currentDate = new Date()
 const options = {
  weekday : 'short',
  day : '2-digit',
  month : 'short'
 }

 return currentDate.toLocaleDateString("en-GB", options)

}

console.log(weatherData);

const {
sys: {country},
name : countryName,
main : {temp, humidity},
weather : [{id, main }],
wind : {speed}
} = weatherData

  currentLocation.textContent = `${countryName}, ${country}`
  cityTemp.textContent = `${Math.round(temp)} °C`
  weatherCondition.textContent = main
  humidityValue.textContent = `${humidity} %`
  windValue.textContent = `${Math.round(speed)} km/h`

  weatherIcon.src = `assets/weather/${getWeatherIcon(id)}`
currentDateTxt.textContent = getCurrentDay()



  await updateForecastInfo(city)
  showDisplaySection(weatherInfoSection)

};

async function updateForecastInfo(city) {
 const forecastData = await getFetchData('forecast', city);
 const timeTaken = '12:00:00'
 const todayDate = new Date().toISOString().split('T')[0]
forecastItemsContainer.innerHTML = ''



 forecastData.list.forEach((forecastW) => {
if(forecastW.dt_txt.includes(timeTaken))  {
updateForecastItems(forecastW)
}
 })
 
}

function updateForecastItems(weatherData) {
const {
  dt_txt : date,
  weather : [{id}],
  main : {temp}
} = weatherData

const dateTaken = new Date(date)
const dateOption = {
  day : '2-digit',
  month : 'short'
}



const dateResults = dateTaken.toLocaleDateString('en-US', dateOption)


const forecastItem = `
    <div class="forecast-item">
            <h4 class="forecast-date regular-txt">${dateResults}</h4>
            <img src="/assets/weather/${getWeatherIcon(id)}"  class="forcast-img">
            <h4 class="forecast-temp">${Math.round(temp)} °C</h4>
          </div>`


          forecastItemsContainer.insertAdjacentHTML('beforeend', forecastItem)

}

function showDisplaySection (section) {
  [weatherInfoSection, searchCitySection, notFoundSec].forEach(section => section.style.display = "none");
section.style.display = 'block'
}



  searchBtn.addEventListener("click", () => {
    if (cityInput.value.trim() !== "") {
    fetchWeather(cityInput.value)
      cityInput.value = "";
      cityInput.blur();
    }
  });

  cityInput.addEventListener("keydown", (event) => {
    if (event.key == "Enter" && cityInput.value.trim() !== "") {
     fetchWeather(cityInput.value)
      cityInput.value = "";
      cityInput.blur();
    }
  });
});