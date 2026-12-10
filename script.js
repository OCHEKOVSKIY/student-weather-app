const form = document.querySelector('#form');
const cityInput = document.querySelector('#city');
const result = document.querySelector('#result');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;
  result.textContent = 'Загружаем погоду...';
  try {
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ru`);
    if (!geoResponse.ok) throw new Error('Ошибка поиска');
    const geo = await geoResponse.json();
    if (!geo.results?.length) { result.textContent = 'Город не найден. Попробуйте другое название.'; return; }
    const place = geo.results[0];
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m`);
    if (!response.ok) throw new Error('Ошибка загрузки');
    const data = await response.json();
    result.replaceChildren();
    const title = document.createElement('h2');
    title.textContent = `${place.name}, ${place.country || ''}`;
    const temperature = document.createElement('p');
    temperature.className = 'temperature';
    temperature.textContent = `${Math.round(data.current.temperature_2m)} °C`;
    const wind = document.createElement('p');
    wind.textContent = `Ветер: ${data.current.wind_speed_10m} км/ч`;
    result.append(title, temperature, wind);
  } catch (error) {
    result.textContent = 'Не удалось получить погоду. Проверьте интернет и попробуйте ещё раз.';
  }
});
