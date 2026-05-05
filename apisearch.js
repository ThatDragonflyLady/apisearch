const searchInput = document.getElementById("apisearchInput");
const searchBtn = document.getElementById("apisearchBtn");
const statusMsg = document.getElementById("apisearchStatus");
const resultsDiv = document.getElementById("apisearchResults");

async function runSearch() {
	const term = searchInput.value.trim();
	
	if (!term) {
		statusMsg.textContent = "Please enter a city name.";
		resultDiv.innerHTML = "";
		return;
	
}
statusMsg.textContent ="Searching for city name.";
resultsDiv.innerHTML = "";

try {
	const geoUrl = `https://open-meteo.com{encodeURIComponent(term)}&count=1&language=en&format=json`;
	const geoRes = await fetch(geoUrl);
	const geoData = await geoRes.json();
	
	if (!geoData.results || geoData.results.length === 0){
		statusMsg.textContent = "City not found, Try again.";
		return;
	}
	
	const city = geoData,results[0];
	const { latitude, longitude, name, country } = city;
	
	statusMsg.textContent =  `Found ${name}. Getting weather...`;
	
	const weatherUrl =  `https://open-meteo.com{latitude}&longitude=${longitude}&current_weather=true`;
	const weatherRes = await fetch(weatherUrl);
	const weatherData = await weatherRes.json();

	const current = weatherData.current_weather;
	
	statusMsg.textContent = `Results for ${name},${country}`;
	resultsDiv.innerHTML =  `
            <div class="weather-card">
                <h2>${name}</h2>
                <div class="temp">${Math.round(current.temperature)}°C</div>
                <p>Wind Speed: ${current.windspeed} km/h</p>
            </div>
        `;
	} catch (error) {
		statusMsg.textContent = "Connection error. Please try again.";
		console.error(error);
	}
}
searchBtn.addEventListener("click",runSearch);

searchInput.addEventListener("keypress", (e) =>{
	if (e.key === "Enter") runSearch();
})
