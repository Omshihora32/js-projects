const tempInput = document.querySelector("#tempInput");
const result_content = document.querySelector(".result-content");
const celsiusToFahrenheit = document.querySelector("#celsiusToFahrenheit");
const fahrenheitToCelsius = document.querySelector("#fahrenheitToCelsius");

function calculate_temperature(conversionType) {
    const temperature = parseFloat(tempInput.value);
    
    if(isNaN(temperature)) {
        result_content.textContent = "Please enter a valid temperature!";
        return;
    }
    
    let result;
    let message;
    
    switch (conversionType) {
        case "toFahrenheit":
            result = ((9/5) * temperature) + 32;
            message = `${temperature}°C → ${result.toFixed(2)}°F`;
            break;
            
        case "toCelsius":
            result = (temperature - 32) * (5/9);
            message = `${temperature}°F → ${result.toFixed(2)}°C`;
            break;
    }
    
    result_content.textContent = message;
}

celsiusToFahrenheit.addEventListener("click", () => calculate_temperature("toFahrenheit"));
fahrenheitToCelsius.addEventListener("click", () => calculate_temperature("toCelsius"));