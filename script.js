const userTab = document.querySelector("[data-userWeather]");
const searchTab = document.querySelector("[data-searchWeather]");
const userContainer = document.querySelector(".weather-container");

const grantAcessContainer = document.querySelector(".grantlocation");
const searchForm = document.querySelector("[data-searchForm]");
const loadingScreen = document.querySelector(".Loading-container");
const userInfoContainer = document.querySelector(".user-info-container");
const errorContainer = document.querySelector("[data-errorContainer]");
const errorMessage = document.querySelector("[data-errorMessage]");

const API_KEY = "80da7671516eba1777df0051e80ab1e0";
let currentTab = userTab;
currentTab.classList.add("current-tab");

// FIX 3: Call getFromSessionStorage on page load so returning users see their saved weather
getFromSessionStorage();

userTab.addEventListener("click", () => { switchTab(userTab); });
searchTab.addEventListener("click", () => { switchTab(searchTab); });

function switchTab(clickedTab) {
    if (clickedTab != currentTab) {
        currentTab.classList.remove("current-tab");
        currentTab = clickedTab;
        currentTab.classList.add("current-tab");
        if (!searchForm.classList.contains("active")) {
            userInfoContainer.classList.remove("active");
            grantAcessContainer.classList.remove("active");
            errorContainer.classList.remove("active");
            searchForm.classList.add("active");
        } else {
            searchForm.classList.remove("active");
            userInfoContainer.classList.remove("active");
            errorContainer.classList.remove("active");
            getFromSessionStorage();
        }
    }
}

function getFromSessionStorage() {
    const localCoordinates = sessionStorage.getItem("user-coordinates");
    if (!localCoordinates) {
        grantAcessContainer.classList.add("active");
    } else {
        const coordinates = JSON.parse(localCoordinates);
        fetchUserWeatherInfo(coordinates);
    }
}

// FIX 1 & 2: Show error UI instead of silently failing
function showError(message) {
    loadingScreen.classList.remove("active");
    userInfoContainer.classList.remove("active");
    grantAcessContainer.classList.remove("active");
    errorMessage.innerText = message;
    errorContainer.classList.add("active");
}

async function fetchUserWeatherInfo(coordinates) {
    const { lat, lon } = coordinates;
    grantAcessContainer.classList.remove("active");
    errorContainer.classList.remove("active");
    loadingScreen.classList.add("active");

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        const data = await response.json();

        // FIX 2: Validate API response before rendering
        if (data.cod !== 200) {
            showError(data.message || "Unable to fetch weather. Please try again.");
            return;
        }

        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");
        renderWeatherInfo(data);
    } catch (error) {
        showError("Network error. Please check your connection and try again.");
    }
}

function renderWeatherInfo(weatherInfo) {
    const cityName = document.querySelector("[data-cityName]");
    const countryIcon = document.querySelector("[data-country-Icon]");
    const desc = document.querySelector("[data-weatherDesc]");
    const weatherIcon = document.querySelector("[data-weatherIcon]");
    const temp = document.querySelector("[data-Temp]");
    const windSpeed = document.querySelector("[data-windspeed]");
    const humidity = document.querySelector("[data-Humidity]");
    const cloud = document.querySelector("[data-cloud]");

    cityName.innerText = weatherInfo?.name;
    countryIcon.src = `https://flagcdn.com/w320/${weatherInfo?.sys?.country.toLowerCase()}.png`;
    desc.innerText = weatherInfo?.weather?.[0]?.description;
    weatherIcon.src = `https://openweathermap.org/img/w/${weatherInfo?.weather?.[0]?.icon}.png`;
    temp.innerText = `${weatherInfo?.main?.temp} °C`;
    windSpeed.innerText = `${weatherInfo?.wind?.speed} m/s`;
    humidity.innerText = `${weatherInfo?.main?.humidity}%`;
    cloud.innerText = `${weatherInfo?.clouds?.all}%`;
}

const grantAcessButton = document.querySelector("[data-grantAcess]");
grantAcessButton.addEventListener("click", getLocation);

function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, () => {
            showError("Location access denied. Please allow location or use Search tab.");
        });
    } else {
        showError("Geolocation is not supported by your browser. Use the Search tab instead.");
    }
}

function showPosition(position) {
    const userCoordinates = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
    };
    sessionStorage.setItem("user-coordinates", JSON.stringify(userCoordinates));
    fetchUserWeatherInfo(userCoordinates);
}

const searchInput = document.querySelector("[data-searchInput]");
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = searchInput.value.trim();
    if (city === "") return;
    fetchSearchWeatherInfo(city);
});

async function fetchSearchWeatherInfo(city) {
    loadingScreen.classList.add("active");
    userInfoContainer.classList.remove("active");
    grantAcessContainer.classList.remove("active");
    errorContainer.classList.remove("active");

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );
        const data = await response.json();

        // FIX 2: Validate API response — catch city not found (cod: "404")
        if (String(data.cod) !== "200") {
            showError(`"${city}" not found. Please check the city name and try again.`);
            return;
        }

        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");
        renderWeatherInfo(data);
    } catch (err) {
        showError("Network error. Please check your connection and try again.");
    }
}
