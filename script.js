const apiKey = "31627e50fcc30b53e67fd8fe90f96d4d";
const searchInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

// Ob-havo holatiga qarab ikonka klassini qaytaruvchi funksiya
function getIconClass(condition) {
    const icons = {
        'Clear': 'fa-sun',
        'Clouds': 'fa-cloud',
        'Rain': 'fa-cloud-showers-heavy',
        'Drizzle': 'fa-cloud-rain',
        'Mist': 'fa-smog',
        'Snow': 'fa-snowflake',
        'Thunderstorm': 'fa-bolt'
    };
    return icons[condition] || 'fa-cloud-sun';
}



// Ma'lumotlarni silliq ko'rsatish uchun animatsiya
function animateCards() {
    gsap.from(".prof-card", {
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: "power2.out"
    });
}

async function checkWeather(city) {
    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?units=metric&q=${city}&appid=${apiKey}`;

    try {
        const response = await fetch(currentUrl);
        const data = await response.json();

        if (response.status == 404) {
            alert("Shahar topilmadi!");
            return;
        }

        document.getElementById("city").innerText = `${data.name}, ${data.sys.country}`;
        document.getElementById("main-temp").innerHTML = `${Math.round(data.main.temp)}°<span>c</span>`;
        document.getElementById("description").innerText = data.weather[0].description;
        document.getElementById("humidity").innerText = `${data.main.humidity}%`;
        document.getElementById("wind").innerText = `${Math.round(data.wind.speed * 3.6)} km/h`;
        document.getElementById("feels-like").innerText = `${Math.round(data.main.feels_like)}°`;
        document.getElementById("visibility").innerText = `${(data.visibility / 1000).toFixed(1)} km`;

        document.getElementById("main-icon").className = `fas ${getIconClass(data.weather[0].main)}`;

        const fResponse = await fetch(forecastUrl);
        const fData = await fResponse.json();

        // Soatbay prognoz (Hourly)
        const hourlyList = document.getElementById("hourly-forecast-list");
        hourlyList.innerHTML = ""; // Oldin tozalaymiz
        for (let i = 0; i < 6; i++) {
            const item = fData.list[i];
            const hour = new Date(item.dt * 1000).getHours();

            // Muhim: har bir itemga rang va ko'rinish beramiz
            hourlyList.innerHTML += `
        <div class="forecast-item" style="color: white; text-align: center; min-width: 70px;">
            <p style="margin: 0; font-size: 14px;">${hour}:00</p>
            <i class="fas ${getIconClass(item.weather[0].main)}" style="font-size: 20px; margin: 10px 0; display: block; color: #38bdf8;"></i>
            <span style="font-weight: bold;">${Math.round(item.main.temp)}°</span>
        </div>
    `;
        }

        // 5 Kunlik prognoz (Weekly)
        const weeklyList = document.getElementById("weekly-forecast-list");
        weeklyList.innerHTML = "";
        fData.list.forEach(item => {
            if (item.dt_txt.includes("12:00:00")) {
                const day = new Date(item.dt * 1000).toLocaleDateString('uz-UZ', { weekday: 'short' });
                weeklyList.innerHTML += `
                    <div class="forecast-row" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.05); opacity: 0;">
                        <span style="width: 50px">${day}</span>
                        <i class="fas ${getIconClass(item.weather[0].main)}" style="color: #38bdf8"></i>
                        <span style="font-weight: 600">${Math.round(item.main.temp)}°</span>
                    </div>
                `;
            }
        });

        // 3. Animatsiyalarni ishga tushirish
        animateCards();
        gsap.to(".forecast-item", { opacity: 1, scale: 1, stagger: 0.1, duration: 0.5 });
        gsap.to(".forecast-row", { opacity: 1, x: 0, stagger: 0.1, duration: 0.5, delay: 0.3 });

    } catch (error) {
        console.error("Xatolik:", error);
    }
}

// Events
searchBtn.onclick = () => {
    if (searchInput.value.trim() !== "") checkWeather(searchInput.value);
};

searchInput.onkeydown = (e) => {
    if (e.key === "Enter" && searchInput.value.trim() !== "") checkWeather(searchInput.value);
};


// Sidebar elementlarini tanlab olamiz
const navItems = document.querySelectorAll('.nav-item');

navItems.forEach(item => {
    item.addEventListener('click', function () {
        // Avvalgi faol elementdan 'active' klassini olib tashlaymiz
        document.querySelector('.nav-item.active').classList.remove('active');
        // Bosilgan elementga 'active' klassini qo'shamiz
        this.classList.add('active');

        // Qaysi tugma bosilganiga qarab amal bajaramiz
        const action = this.id;

        switch (action) {
            case 'nav-dashboard':
                console.log("Asosiy panelga o'tildi");
                // Dashboardni qayta yuklash yoki ko'rsatish
                break;
            case 'nav-map':
                alert("Xarita bo'limi tez kunda ishga tushadi!");
                break;
            case 'nav-stats':
                alert("Statistika bo'limi tayyorlanmoqda...");
                break;
            case 'nav-settings':
                alert("Sozlamalar paneli ochildi.");
                break;
        }
    });
});



// Start
window.onload = () => checkWeather("Tashkent");