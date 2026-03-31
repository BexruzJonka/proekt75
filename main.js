const countriesGrid = document.getElementById('countries-grid');
const searchInput = document.getElementById('search');
const themeToggle = document.getElementById('theme-toggle');
const themeText = document.getElementById('theme-text');
const themeIcon = document.getElementById('theme-icon');

let countriesData = [];

// 1. Загрузка данных
async function fetchCountries() {
    try {
        const response = await fetch('https://restcountries.com/v3.1/all');
        const data = await response.json();
        countriesData = data;
        renderCountries(countriesData);
    } catch (error) {
        console.error("Xatolik yuz berdi:", error);
        countriesGrid.innerHTML = `<p class="text-red-500">Ma'lumot yuklashda xatolik...</p>`;
    }
}

// 2. Рендер карточек (стиль как на фото 4)
function renderCountries(data) {
    countriesGrid.innerHTML = '';

    // Берем первые 12 или 20 для красоты
    data.slice(0, 20).forEach(country => {
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-[#2b3945] rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer";

        card.innerHTML = `
            <img src="${country.flags.svg}" alt="${country.name.common}" class="w-full h-40 object-cover border-b dark:border-gray-700">
            <div class="p-6">
                <h2 class="font-extrabold text-lg mb-4">${country.name.common}</h2>
                <div class="space-y-1 text-sm font-semibold">
                    <p>Population: <span class="font-light text-gray-500 dark:text-gray-300">${country.population.toLocaleString()}</span></p>
                    <p>Region: <span class="font-light text-gray-500 dark:text-gray-300">${country.region}</span></p>
                    <p>Capital: <span class="font-light text-gray-500 dark:text-gray-300">${country.capital ? country.capital[0] : 'N/A'}</span></p>
                </div>
            </div>
        `;
        countriesGrid.appendChild(card);
    });
}

// 3. Поиск по имени
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = countriesData.filter(country => 
        country.name.common.toLowerCase().includes(term)
    );
    renderCountries(filtered);
});

// 4. Переключатель темной темы
themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    
    const isDark = document.documentElement.classList.contains('dark');
    themeText.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    themeIcon.textContent = isDark ? '☀️' : '🌙';
    
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Сохранение темы при перезагрузке
if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.classList.add('dark');
    themeText.textContent = 'Light Mode';
    themeIcon.textContent = '☀️';
}

fetchCountries();