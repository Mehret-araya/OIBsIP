const temperatureInput = document.getElementById('temperature');
const unitSelect = document.getElementById('unit');
const convertButton = document.getElementById('convertBtn');
const errorMessage = document.getElementById('errorMessage');
const results = {
  celsius: document.getElementById('celsiusResult'),
  fahrenheit: document.getElementById('fahrenheitResult'),
  kelvin: document.getElementById('kelvinResult')
};

function clearResults() {
  Object.values(results).forEach((result) => { result.textContent = '--'; });
}

function convertTemperature() {
  errorMessage.textContent = '';
  temperatureInput.removeAttribute('aria-invalid');
  clearResults();

  const temperature = temperatureInput.valueAsNumber;
  if (temperatureInput.value.trim() === '' || !Number.isFinite(temperature)) {
    errorMessage.textContent = 'Enter a valid numeric temperature.';
    temperatureInput.setAttribute('aria-invalid', 'true');
    temperatureInput.focus();
    return;
  }

  let celsius;
  switch (unitSelect.value) {
    case 'celsius': celsius = temperature; break;
    case 'fahrenheit': celsius = (temperature - 32) * 5 / 9; break;
    case 'kelvin': celsius = temperature - 273.15; break;
    default:
      errorMessage.textContent = 'Select a supported temperature unit.';
      return;
  }

  if (celsius < -273.15) {
    errorMessage.textContent = 'Temperature cannot be below absolute zero (-273.15 °C).';
    temperatureInput.setAttribute('aria-invalid', 'true');
    temperatureInput.focus();
    return;
  }

  const values = {
    celsius,
    fahrenheit: celsius * 9 / 5 + 32,
    kelvin: celsius + 273.15
  };
  Object.entries(values).forEach(([unit, value]) => {
    results[unit].textContent = value.toFixed(2);
  });
}

convertButton.addEventListener('click', convertTemperature);
temperatureInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') convertTemperature();
});
