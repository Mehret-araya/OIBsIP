// Get HTML elements
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertButton = document.getElementById("convertBtn");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");

const errorMessage = document.getElementById("errorMessage");


// Listen for button click
convertButton.addEventListener("click", function () {


    // Clear previous error
    errorMessage.textContent = "";


    // Get user input
    const temperature = Number(temperatureInput.value);

    const selectedUnit = unitSelect.value;



    // Validation: empty or not a number
    if (temperatureInput.value === "" || isNaN(temperature)) {

        errorMessage.textContent = "Please enter a valid temperature.";

        return;
    }



    let celsius;
    let fahrenheit;
    let kelvin;



    // Convert based on selected unit

    if (selectedUnit === "celsius") {


        celsius = temperature;

        fahrenheit = (temperature * 9 / 5) + 32;

        kelvin = temperature + 273.15;


    } 


    else if (selectedUnit === "fahrenheit") {


        fahrenheit = temperature;

        celsius = (temperature - 32) * 5 / 9;

        kelvin = ((temperature - 32) * 5 / 9) + 273.15;


    } 


    else if (selectedUnit === "kelvin") {


        kelvin = temperature;

        celsius = temperature - 273.15;

        fahrenheit = ((temperature - 273.15) * 9 / 5) + 32;

    }



    // Absolute zero check
    if (celsius < -273.15) {

        errorMessage.textContent =
        "Temperature cannot be below absolute zero (-273.15°C).";

        return;
    }



    // Display results

    celsiusResult.textContent = celsius.toFixed(2);

    fahrenheitResult.textContent = fahrenheit.toFixed(2);

    kelvinResult.textContent = kelvin.toFixed(2);


});