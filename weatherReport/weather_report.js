
function showweatherDetails(event) {
    event.preventDefault();

    const city = document.getElementById('city').value.trim();

    const apiKey = 'cc94580ed629a0a2af90fc89c49ad8eb';

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    const weatherInfo = document.getElementById('weatherInfo');

    weatherInfo.innerHTML = 'Loading weather...';

    fetch(apiUrl)

        .then(response => response.json())

        .then(data => {

            if (data.cod !== 200) {
                weatherInfo.innerHTML = `<p>Error: ${data.message}</p>`;
                return;
            }

            weatherInfo.innerHTML = `
                <h2>Weather in ${data.name}</h2>
                <p>Temperature: ${data.main.temp} °C</p>
                <p>Weather: ${data.weather[0].description}</p>
                <p>Humidity: ${data.main.humidity}%</p>
                <p>Wind Speed: ${data.wind.speed} m/s</p>
            `;

        })

        .catch(error => {
            weatherInfo.innerHTML = 'Unable to fetch weather data.';
            console.log('Error:', error);
        });
}

document.getElementById('weatherForm')
    .addEventListener('submit', showweatherDetails);

