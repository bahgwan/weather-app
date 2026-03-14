// Key comes from config.js (copy config.example.js → config.js and add your key)
const apiKey = typeof window.OPENWEATHER_API_KEY !== "undefined"
  ? window.OPENWEATHER_API_KEY
  : "YOUR_OPENWEATHER_API_KEY";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// City list for spelling correction (no extra API – fuzzy match then use OpenWeather)
const CITY_LIST = [
  "New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose",
  "London", "Manchester", "Birmingham", "Leeds", "Liverpool", "Glasgow", "Edinburgh", "Bristol", "Cardiff", "Belfast",
  "Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier", "Bordeaux", "Lille",
  "Berlin", "Munich", "Hamburg", "Cologne", "Frankfurt", "Stuttgart", "Düsseldorf", "Dortmund", "Essen", "Leipzig",
  "Madrid", "Barcelona", "Valencia", "Seville", "Zaragoza", "Málaga", "Murcia", "Palma", "Bilbao", "Alicante",
  "Rome", "Milan", "Naples", "Turin", "Palermo", "Genoa", "Bologna", "Florence", "Venice", "Verona",
  "Tokyo", "Osaka", "Yokohama", "Nagoya", "Sapporo", "Kobe", "Kyoto", "Fukuoka", "Kawasaki", "Saitama",
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad", "Pune", "Surat", "Jaipur",
  "Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Newcastle", "Canberra", "Hobart", "Darwin",
  "Toronto", "Vancouver", "Montreal", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Quebec City", "Hamilton", "Victoria",
  "Mexico City", "Guadalajara", "Monterrey", "Puebla", "Tijuana", "León", "Juárez", "Zapopan", "Mérida", "Cancún",
  "São Paulo", "Rio de Janeiro", "Brasília", "Salvador", "Fortaleza", "Belo Horizonte", "Manaus", "Curitiba", "Recife", "Porto Alegre",
  "Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan", "Nizhny Novgorod", "Chelyabinsk", "Samara", "Rostov", "Ufa",
  "Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu", "Hangzhou", "Wuhan", "Xi'an", "Nanjing", "Chongqing",
  "Seoul", "Busan", "Incheon", "Daegu", "Daejeon", "Gwangju", "Ulsan", "Suwon", "Changwon", "Seongnam",
  "Cairo", "Alexandria", "Giza", "Sharm El Sheikh", "Hurghada", "Luxor", "Aswan", "Port Said", "Suez", "Mansoura",
  "Lagos", "Abuja", "Kano", "Ibadan", "Port Harcourt", "Benin City", "Maiduguri", "Zaria", "Aba", "Jos",
  "Johannesburg", "Cape Town", "Durban", "Pretoria", "Port Elizabeth", "Bloemfontein", "East London", "Polokwane", "Nelspruit", "Kimberley",
  "Dubai", "Abu Dhabi", "Sharjah", "Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Kuwait City", "Doha",
  "Istanbul", "Ankara", "Izmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep", "Mersin", "Diyarbakır",
  "Bangkok", "Chiang Mai", "Phuket", "Pattaya", "Krabi", "Koh Samui", "Hua Hin", "Chiang Rai", "Nakhon Ratchasima", "Udon Thani",
  "Singapore", "Kuala Lumpur", "Jakarta", "Manila", "Ho Chi Minh City", "Hanoi", "Phnom Penh", "Yangon", "Vientiane", "Bandar Seri Begawan",
  "Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven", "Groningen", "Tilburg", "Almere", "Breda", "Nijmegen",
  "Brussels", "Antwerp", "Ghent", "Charleroi", "Liège", "Bruges", "Namur", "Leuven", "Mons", "Aalst",
  "Vienna", "Graz", "Linz", "Salzburg", "Innsbruck", "Klagenfurt", "Villach", "Wels", "St. Pölten", "Dornbirn",
  "Zurich", "Geneva", "Basel", "Bern", "Lausanne", "Winterthur", "Lucerne", "St. Gallen", "Lugano", "Biel",
  "Stockholm", "Gothenburg", "Malmö", "Uppsala", "Västerås", "Örebro", "Linköping", "Helsingborg", "Jönköping", "Norrköping",
  "Copenhagen", "Aarhus", "Odense", "Aalborg", "Frederiksberg", "Esbjerg", "Gentofte", "Gladsaxe", "Randers", "Kolding",
  "Oslo", "Bergen", "Trondheim", "Stavanger", "Drammen", "Fredrikstad", "Kristiansand", "Sandnes", "Tromsø", "Sarpsborg",
  "Helsinki", "Espoo", "Tampere", "Vantaa", "Oulu", "Turku", "Jyväskylä", "Lahti", "Kuopio", "Pori",
  "Dublin", "Cork", "Limerick", "Galway", "Waterford", "Drogheda", "Dundalk", "Swords", "Bray", "Navan",
  "Lisbon", "Porto", "Amadora", "Braga", "Coimbra", "Funchal", "Setúbal", "Almada", "Faro", "Aveiro",
  "Athens", "Thessaloniki", "Patras", "Heraklion", "Larissa", "Volos", "Rhodes", "Ioannina", "Chania", "Chalcis",
  "Warsaw", "Kraków", "Łódź", "Wrocław", "Poznań", "Gdańsk", "Szczecin", "Bydgoszcz", "Lublin", "Katowice",
  "Prague", "Brno", "Ostrava", "Pilsen", "Liberec", "Olomouc", "České Budějovice", "Hradec Králové", "Ústí nad Labem", "Pardubice",
  "Budapest", "Debrecen", "Szeged", "Miskolc", "Pécs", "Győr", "Nyíregyháza", "Kecskemét", "Székesfehérvár", "Szombathely",
  "Bucharest", "Cluj-Napoca", "Timișoara", "Iași", "Constanța", "Craiova", "Brașov", "Galați", "Ploiești", "Oradea",
  "Sofia", "Plovdiv", "Varna", "Burgas", "Ruse", "Stara Zagora", "Pleven", "Sliven", "Dobrich", "Shumen",
  "Belgrade", "Novi Sad", "Niš", "Kragujevac", "Subotica", "Zrenjanin", "Pančevo", "Čačak", "Novi Pazar", "Kraljevo",
  "Mumbai", "New Delhi", "Karachi", "Lahore", "Islamabad", "Dhaka", "Colombo", "Kathmandu", "Thimphu", "Malé",
  "Tehran", "Mashhad", "Isfahan", "Shiraz", "Tabriz", "Karaj", "Ahvaz", "Qom", "Kermanshah", "Urmia",
  "Baghdad", "Basra", "Mosul", "Erbil", "Najaf", "Karbala", "Sulaymaniyah", "Nasiriyah", "Amarah", "Baqubah",
  "Tel Aviv", "Haifa", "Jerusalem", "Rishon LeZion", "Petah Tikva", "Netanya", "Holon", "Bnei Brak", "Ramat Gan", "Ashkelon",
  "Cape Town", "Nairobi", "Dar es Salaam", "Kampala", "Addis Ababa", "Accra", "Dakar", "Abidjan", "Casablanca", "Algiers",
  "New Orleans", "Las Vegas", "Seattle", "Denver", "Boston", "Nashville", "Detroit", "Portland", "Austin", "Miami",
  "San Francisco", "Washington", "Atlanta", "Minneapolis", "Tampa", "Orlando", "Cleveland", "Pittsburgh", "Cincinnati", "Kansas City",
  "New Delhi", "Shanghai", "Hong Kong", "Taipei", "Barcelona", "Munich", "Amsterdam", "Brussels", "Vienna", "Warsaw",
  "Havana", "Santo Domingo", "San Juan", "Kingston", "Port-au-Prince", "Nassau", "Bridgetown", "Port of Spain", "Guatemala City", "San Salvador",
  "Lima", "Bogotá", "Caracas", "Quito", "La Paz", "Santiago", "Buenos Aires", "Montevideo", "Asunción", "Lima",
  "Reykjavik", "Luxembourg", "Valletta", "Nicosia", "Podgorica", "Skopje", "Tirana", "Sarajevo", "Zagreb", "Ljubljana",
  "Kiev", "Kharkiv", "Odessa", "Dnipro", "Donetsk", "Lviv", "Zaporizhzhia", "Kryvyi Rih", "Mykolaiv", "Mariupol",
  "Minsk", "Riga", "Vilnius", "Tallinn", "Tbilisi", "Yerevan", "Baku", "Chisinau", "Astana", "Bishkek",
  "Ulaanbaatar", "Kathmandu", "Colombo", "Dhaka", "Yangon", "Phnom Penh", "Vientiane", "Bandar Seri Begawan", "Dili", "Port Moresby",
  "Auckland", "Wellington", "Christchurch", "Hamilton", "Tauranga", "Napier", "Dunedin", "Palmerston North", "Nelson", "Rotorua"
];

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const searchIcon = document.querySelector(".weather-icon");
const errorBox = document.querySelector(".error");
const loadingBox = document.querySelector(".loading");
const weatherBox = document.querySelector(".weather");
const cityEl = document.querySelector(".city");
const tempEl = document.querySelector(".temp");
const humidityEl = document.querySelector(".humid");
const windEl = document.querySelector(".nfas");
const descriptionEl = document.querySelector(".description");

const iconMap = {
  Clouds: "images/clouds.png",
  Clear: "images/clear.png",
  Rain: "images/rain.png",
  Drizzle: "images/drizzle.png",
  Mist: "images/mist.png",
  Snow: "images/snow.png",
  Thunderstorm: "images/rain.png",
};

function setVisibility({ showLoading = false, showError = false, showWeather = false }) {
  loadingBox.style.display = showLoading ? "block" : "none";
  errorBox.style.display = showError ? "block" : "none";
  weatherBox.style.display = showWeather ? "block" : "none";
}

function setAllUndefined(message = "Undefined (city/country not found)") {
  errorBox.querySelector("p").textContent = message;

  cityEl.textContent = "Undefined";
  tempEl.textContent = "Undefined";
  humidityEl.textContent = "Undefined";
  windEl.textContent = "Undefined";
  descriptionEl.textContent = "Undefined";
}

/**
 * Suggests a corrected city name using fuzzy matching (e.g. "nowyork" → "New York").
 * No extra API – uses a built-in city list and Fuse.js.
 * Returns the original input if no good match is found.
 */
function correctCitySpelling(input) {
  const trimmed = input.trim();
  if (!trimmed) return trimmed;
  if (typeof Fuse === "undefined") return trimmed;

  const fuse = new Fuse(CITY_LIST, {
    threshold: 0.45,
    includeScore: true,
  });
  const results = fuse.search(trimmed);
  if (results.length === 0) return trimmed;
  const best = results[0];
  if (best.score <= 0.45) return best.item;
  return trimmed;
}

async function checkWeather(city) {
  const trimmedCity = city.trim();

  if (!trimmedCity) {
    setVisibility({ showError: true, showWeather: false, showLoading: false });
    setAllUndefined("Undefined (city/country not found)");
    return;
  }

  const queryForApi = correctCitySpelling(trimmedCity);

  setVisibility({ showLoading: true, showError: false, showWeather: false });

  try {
    const response = await fetch(
      apiUrl + encodeURIComponent(queryForApi) + `&appid=${apiKey}`
    );

    if (!response.ok) {
      setVisibility({ showError: true, showWeather: false, showLoading: false });
      setAllUndefined("Undefined (city/country not found)");
      return;
    }

    const data = await response.json();

    setVisibility({ showWeather: true, showError: false, showLoading: false });

    const cityName = data.name || "Undefined";
    cityEl.textContent = cityName;

    tempEl.textContent =
      data.main && typeof data.main.temp === "number"
        ? Math.round(data.main.temp) + "°C"
        : "Undefined";

    humidityEl.textContent =
      data.main && typeof data.main.humidity === "number"
        ? data.main.humidity + "%"
        : "Undefined";

    windEl.textContent =
      data.wind && typeof data.wind.speed === "number"
        ? data.wind.speed + " m/s"
        : "Undefined";

    const weatherInfo = data.weather && data.weather[0];
    const main = weatherInfo && weatherInfo.main;
    const description = weatherInfo && weatherInfo.description;
    descriptionEl.textContent = description
      ? description.charAt(0).toUpperCase() + description.slice(1)
      : "Undefined";

    searchIcon.src = iconMap[main] || "images/clear.png";
  } catch (e) {
    setVisibility({ showError: true, showWeather: false, showLoading: false });
    setAllUndefined("Undefined (network error)");
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

searchBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkWeather(searchBox.value);
  }
});

