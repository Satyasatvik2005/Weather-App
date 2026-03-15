// public/script.js

// DOM Elements
const countrySelect = document.getElementById('country');
const stateSelect = document.getElementById('state');
const citySelect = document.getElementById('city');
const getWeatherBtn = document.getElementById('getWeather');
const useLocationBtn = document.getElementById('useLocation');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const weatherCard = document.getElementById('weather');

// Weather display elements
const cityName = document.getElementById('cityName');
const date = document.getElementById('date');
const condition = document.getElementById('condition');
const weatherIcon = document.getElementById('weatherIcon');
const temp = document.getElementById('temp');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const feelsLike = document.getElementById('feelsLike');
const sunrise = document.getElementById('sunrise');
const sunset = document.getElementById('sunset');
const forecast = document.getElementById('forecast');

// State management
let selectedCountry = '';
let selectedState = '';
let selectedCity = '';

// ==================== DATABASE ====================

const locationData = {
    "India": {
        states: {
            "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik"],
            "Karnataka": ["Bangalore", "Mysore", "Hubli", "Mangalore"],
            "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
            "Delhi": ["New Delhi", "Delhi"],
            "West Bengal": ["Kolkata", "Howrah", "Durgapur"],
            "Telangana": ["Hyderabad", "Warangal"],
            "Gujarat": ["Ahmedabad", "Surat", "Vadodara"],
            "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur"],
            "Uttar Pradesh": ["Lucknow", "Kanpur", "Agra"],
            "Bihar": ["Patna", "Gaya"],
            "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode"],
            "Punjab": ["Chandigarh", "Amritsar", "Ludhiana"],
            "Haryana": ["Gurgaon", "Faridabad"],
            "Madhya Pradesh": ["Indore", "Bhopal"],
            "Odisha": ["Bhubaneswar", "Cuttack"],
            "Assam": ["Guwahati"]
        }
    },
    "United States": {
        states: {
            "California": ["Los Angeles", "San Francisco", "San Diego", "Sacramento"],
            "New York": ["New York City", "Buffalo", "Rochester"],
            "Texas": ["Houston", "Dallas", "Austin", "San Antonio"],
            "Florida": ["Miami", "Orlando", "Tampa"],
            "Illinois": ["Chicago"],
            "Pennsylvania": ["Philadelphia", "Pittsburgh"],
            "Ohio": ["Columbus", "Cleveland"],
            "Georgia": ["Atlanta"],
            "Washington": ["Seattle"],
            "Massachusetts": ["Boston"],
            "Arizona": ["Phoenix", "Tucson"],
            "Michigan": ["Detroit"],
            "Colorado": ["Denver"],
            "Nevada": ["Las Vegas"],
            "Oregon": ["Portland"]
        }
    },
    "United Kingdom": {
        states: {
            "England": ["London", "Manchester", "Birmingham", "Liverpool", "Leeds"],
            "Scotland": ["Edinburgh", "Glasgow", "Aberdeen"],
            "Wales": ["Cardiff", "Swansea"],
            "Northern Ireland": ["Belfast"]
        }
    },
    "Canada": {
        states: {
            "Ontario": ["Toronto", "Ottawa", "Mississauga", "Hamilton"],
            "Quebec": ["Montreal", "Quebec City"],
            "British Columbia": ["Vancouver", "Victoria"],
            "Alberta": ["Calgary", "Edmonton"],
            "Manitoba": ["Winnipeg"],
            "Nova Scotia": ["Halifax"]
        }
    },
    "Australia": {
        states: {
            "New South Wales": ["Sydney", "Newcastle"],
            "Victoria": ["Melbourne", "Geelong"],
            "Queensland": ["Brisbane", "Gold Coast", "Cairns"],
            "Western Australia": ["Perth"],
            "South Australia": ["Adelaide"],
            "Tasmania": ["Hobart"],
            "Australian Capital Territory": ["Canberra"]
        }
    },
    "Germany": {
        states: {
            "Bavaria": ["Munich", "Nuremberg"],
            "Berlin": ["Berlin"],
            "Hamburg": ["Hamburg"],
            "North Rhine-Westphalia": ["Cologne", "Düsseldorf", "Dortmund"],
            "Baden-Württemberg": ["Stuttgart"],
            "Hesse": ["Frankfurt"],
            "Saxony": ["Leipzig", "Dresden"]
        }
    },
    "France": {
        states: {
            "Île-de-France": ["Paris"],
            "Provence-Alpes-Côte d'Azur": ["Marseille", "Nice"],
            "Auvergne-Rhône-Alpes": ["Lyon"],
            "Occitanie": ["Toulouse"],
            "Nouvelle-Aquitaine": ["Bordeaux"],
            "Hauts-de-France": ["Lille"],
            "Grand Est": ["Strasbourg"]
        }
    },
    "Japan": {
        states: {
            "Tokyo": ["Tokyo"],
            "Osaka": ["Osaka"],
            "Kanagawa": ["Yokohama"],
            "Aichi": ["Nagoya"],
            "Hokkaido": ["Sapporo"],
            "Fukuoka": ["Fukuoka"],
            "Kyoto": ["Kyoto"],
            "Hyogo": ["Kobe"]
        }
    },
    "China": {
        states: {
            "Beijing": ["Beijing"],
            "Shanghai": ["Shanghai"],
            "Guangdong": ["Guangzhou", "Shenzhen"],
            "Jiangsu": ["Nanjing", "Suzhou"],
            "Zhejiang": ["Hangzhou"],
            "Sichuan": ["Chengdu"],
            "Hubei": ["Wuhan"],
            "Fujian": ["Xiamen"]
        }
    }
};

// ==================== INITIALIZE ====================

// Populate countries
function populateCountries() {
    const countries = Object.keys(locationData).sort();
    countrySelect.innerHTML = '<option value="" disabled selected>Select a country</option>';
    
    countries.forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        countrySelect.appendChild(option);
    });
}

populateCountries();

// ==================== EVENT LISTENERS ====================

// Country change
countrySelect.addEventListener('change', function() {
    selectedCountry = this.value;
    
    // Enable state dropdown
    stateSelect.disabled = false;
    stateSelect.innerHTML = '<option value="" disabled selected>Loading states...</option>';
    
    // Disable city dropdown
    citySelect.disabled = true;
    citySelect.innerHTML = '<option value="" disabled selected>Select a state first</option>';
    
    // Disable get weather button
    getWeatherBtn.disabled = true;
    
    // Load states
    setTimeout(() => {
        loadStates(selectedCountry);
    }, 300);
});

// State change
stateSelect.addEventListener('change', function() {
    selectedState = this.value;
    
    // Enable city dropdown
    citySelect.disabled = false;
    citySelect.innerHTML = '<option value="" disabled selected>Loading cities...</option>';
    
    // Load cities
    setTimeout(() => {
        loadCities(selectedCountry, selectedState);
    }, 300);
});

// City change
citySelect.addEventListener('change', function() {
    selectedCity = this.value;
    getWeatherBtn.disabled = false;
});

// Get weather button
getWeatherBtn.addEventListener('click', function() {
    if (selectedCity) {
        fetchWeather(selectedCity);
    }
});

// Use my location button
useLocationBtn.addEventListener('click', function() {
    if (navigator.geolocation) {
        showLoading(true);
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    const response = await fetch(`/api/weather?lat=${latitude}&lon=${longitude}`);
                    const data = await response.json();
                    
                    if (!response.ok) throw new Error(data.error);
                    
                    displayWeather(data.current, data.forecast);
                } catch (err) {
                    showError('Could not get weather for your location');
                } finally {
                    showLoading(false);
                }
            },
            () => {
                showLoading(false);
                showError('Location permission denied');
            }
        );
    } else {
        showError('Geolocation not supported');
    }
});

// ==================== LOAD FUNCTIONS ====================

function loadStates(country) {
    const states = Object.keys(locationData[country]?.states || {}).sort();
    
    stateSelect.innerHTML = '<option value="" disabled selected>Select a state/province</option>';
    
    states.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
}

function loadCities(country, state) {
    const cities = locationData[country]?.states[state] || [];
    
    citySelect.innerHTML = '<option value="" disabled selected>Select a city</option>';
    
    cities.sort().forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
    });
}

// ==================== WEATHER FUNCTIONS ====================

async function fetchWeather(city) {
    showLoading(true);
    
    try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
        const data = await response.json();
        
        if (!response.ok) throw new Error(data.error);
        
        displayWeather(data.current, data.forecast);
    } catch (err) {
        showError(err.message);
    } finally {
        showLoading(false);
    }
}

function displayWeather(current, forecastData) {
    // Current weather
    cityName.textContent = `${current.name}, ${current.sys.country}`;
    
    const now = new Date(current.dt * 1000);
    date.textContent = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const conditionIcon = condition.querySelector('i');
    const conditionSpan = condition.querySelector('span');
    conditionIcon.className = `fas ${getWeatherIcon(current.weather[0].icon)}`;
    conditionSpan.textContent = current.weather[0].main;
    
    weatherIcon.src = `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`;
    temp.textContent = Math.round(current.main.temp);
    description.textContent = current.weather[0].description;
    humidity.textContent = current.main.humidity + '%';
    wind.textContent = current.wind.speed + ' m/s';
    feelsLike.textContent = Math.round(current.main.feels_like) + '°C';
    
    sunrise.textContent = formatTime(current.sys.sunrise);
    sunset.textContent = formatTime(current.sys.sunset);
    
    // Forecast
    displayForecast(forecastData);
    
    weatherCard.classList.remove('hidden');
}

function displayForecast(data) {
    const daily = {};
    
    data.list.forEach(item => {
        const date = new Date(item.dt * 1000).toLocaleDateString();
        if (!daily[date]) {
            daily[date] = {
                temps: [],
                icon: item.weather[0].icon,
                desc: item.weather[0].description
            };
        }
        daily[date].temps.push(item.main.temp);
    });
    
    let html = '';
    Object.entries(daily).slice(0, 5).forEach(([date, d]) => {
        const min = Math.min(...d.temps);
        const max = Math.max(...d.temps);
        const displayDate = new Date(date).toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
        
        html += `
            <div class="forecast-card">
                <div class="date">${displayDate}</div>
                <img src="https://openweathermap.org/img/wn/${d.icon}.png" alt="">
                <div class="temp">
                    <span>${Math.round(max)}°</span>
                    <span>${Math.round(min)}°</span>
                </div>
                <div class="desc">${d.desc}</div>
            </div>
        `;
    });
    
    forecast.innerHTML = html;
}

// ==================== HELPER FUNCTIONS ====================

function getWeatherIcon(icon) {
    const icons = {
        '01d': 'fa-sun', '01n': 'fa-moon',
        '02d': 'fa-cloud-sun', '02n': 'fa-cloud-moon',
        '03d': 'fa-cloud', '03n': 'fa-cloud',
        '04d': 'fa-cloud', '04n': 'fa-cloud',
        '09d': 'fa-cloud-rain', '09n': 'fa-cloud-rain',
        '10d': 'fa-cloud-sun-rain', '10n': 'fa-cloud-moon-rain',
        '11d': 'fa-cloud-bolt', '11n': 'fa-cloud-bolt',
        '13d': 'fa-snowflake', '13n': 'fa-snowflake',
        '50d': 'fa-smog', '50n': 'fa-smog'
    };
    return icons[icon] || 'fa-cloud';
}

function formatTime(timestamp) {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showLoading(isLoading) {
    if (isLoading) {
        loading.classList.remove('hidden');
        weatherCard.classList.add('hidden');
        getWeatherBtn.disabled = true;
    } else {
        loading.classList.add('hidden');
        if (selectedCity) getWeatherBtn.disabled = false;
    }
}

function showError(msg) {
    errorMessage.textContent = msg;
    error.classList.remove('hidden');
    weatherCard.classList.add('hidden');
    
    setTimeout(() => {
        error.classList.add('hidden');
    }, 5000);
}

console.log('✅ Weather app loaded');