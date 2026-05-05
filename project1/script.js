const APIkey = "b2be80bee29181d82c339157d6034666";
const API_Url= "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox= document.querySelector(".search input");
const searchBtn= document.querySelector(".search button");
const WeatherIcon= document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(API_Url + city + `&appid=${APIkey}`);
    if(response.status== 404){
        document.querySelector(".error").style.display= "block";
        document.querySelector(".weather").style.display="none"
    }
    else{
  
    var data = await response.json();
    
document.querySelector(".city").innerHTML=data.name;
document.querySelector(".temp").innerHTML=Math.round(data.main.temp) + "°c";
document.querySelector(".humidity").innerHTML=data.main.humidity + "%";
document.querySelector(".wind").innerHTML=data.wind.speed + " km/h";

if(data.weather[0].main=="Clouds"){
WeatherIcon.src= "images/cloud.png"
}
else if(data.weather[0].main == "Clear"){
    WeatherIcon.src = "images/clear.png"
}
else if(data.weather[0].main == "Rain"){
    WeatherIcon.src = "images/rain.png"

}
else if(data.weather[0].main == "Drizzle"){
    WeatherIcon.src = "images/drizzle.png"
}
else if(data.weather[0].main == "Mist"){
    WeatherIcon.src = "images/mist.png"
}

document.querySelector(".weather").style.display = "block";
}
}

searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);

});


