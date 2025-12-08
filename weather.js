const daitabeas = {
    tehran: { city: "tehran", temp: 12, weather: "cloudy", humidity: 23, windSpeed: 30, windDirection: "to north", logo: "suny.png", wallpaper: "./img/tahran.jpg" },
    esfahan: { city: "esfahan", temp: 32, weather: "sunny", humidity: 20, windSpeed: 22, windDirection: "to north", logo: "cloudy.png", wallpaper: "./img/esfahan.jpg" },
    khorramabad: { city: "khorramabad", temp: 8, weather: "storm", humidity: 23, windSpeed: 30, windDirection: "to north", logo: "thunderbolt.png", wallpaper: "./img/khoramabad.jpg" },
    mashhad: { city: "mashhad", temp: 4, weather: "rainy", humidity: 23, windSpeed: 30, windDirection: "to north", logo: "rainy.png", wallpaper: "./img/mashad.jpg" },
    yazd: { city: "yazd", temp: 4, weather: "sunny", humidity: 23, windSpeed: 30, windDirection: "to north", logo: "suny.png", wallpaper: "./img/yazd.jpg" }
};

let searchBar = document.querySelector(".text");
let SearchBtn = document.querySelector(".search-btn");

SearchBtn.addEventListener("click", () => {
    let searchBarValue = searchBar.value;
    let mainCityDatas = daitabeas[searchBarValue];
    
    if (mainCityDatas) {
        document.querySelector(".city").innerHTML = "Weather in " + mainCityDatas.city;
        document.querySelector(".temp").innerHTML = mainCityDatas.temp + "°C";
        document.querySelector(".description").innerHTML = mainCityDatas.weather;
        document.querySelector(".icon").setAttribute("src", mainCityDatas.logo);
        document.querySelector(".humidity").innerHTML = "Humidity is " + mainCityDatas.humidity + "%";
        document.querySelector(".wind").innerHTML = "Wind speed is " + mainCityDatas.windSpeed + " Km/h";
        document.querySelector(".windDirection").innerHTML = "Wind direction: " + mainCityDatas.windDirection;
        document.body.style.backgroundImage = "url(" + mainCityDatas.wallpaper + ")";
        document.querySelector(".hint").style.display = "none";
        document.querySelector(".all").style.height ="310px";
    
    } else {
        document.querySelector(".entercity").innerHTML = "Enter a valid city name";
        document.querySelector(".hint").style.display = "none";
    }
});
