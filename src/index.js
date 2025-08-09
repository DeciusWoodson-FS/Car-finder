// Imports your SCSS stylesheet
import "./styles/index.scss";

// Imports the JSON data directly. Webpack will handle loading it.
import carDataJSON from "../car-dataset.json";

document.addEventListener("DOMContentLoaded", () => {
  const yearSelect = document.getElementById("year-select");
  const makeSelect = document.getElementById("make-select");
  const modelSelect = document.getElementById("model-select");

  let carData = carDataJSON;
  let selectedYear = null;
  let selectedMake = null;

  // --- Helper Functions ---
  function populateDropdown(selectElement, items, placeholder) {
    selectElement.innerHTML = `<option value="" disabled selected>${placeholder}</option>`;
    items.forEach((item) => {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = item;
      selectElement.appendChild(option);
    });
  }

  function populateYears() {
    const years = [...new Set(carData.map((car) => car.year))].sort(
      (a, b) => b - a
    );
    populateDropdown(yearSelect, years, "Vehicle Year");
  }

  // --- Event Handlers ---
  function handleYearChange(event) {
    selectedYear = parseInt(event.target.value, 10);
    modelSelect.disabled = true;
    populateDropdown(modelSelect, [], "Vehicle Model");
    const makesForYear = [
      ...new Set(
        carData
          .filter((car) => car.year === selectedYear)
          .map((car) => car.Manufacturer)
      ),
    ].sort();
    populateDropdown(makeSelect, makesForYear, "Vehicle Make");
    makeSelect.disabled = false;
  }

  function handleMakeChange(event) {
    selectedMake = event.target.value;
    const modelsForMake = [
      ...new Set(
        carData
          .filter(
            (car) =>
              car.year === selectedYear && car.Manufacturer === selectedMake
          )
          .map((car) => car.model)
      ),
    ].sort();
    populateDropdown(modelSelect, modelsForMake, "Vehicle Model");
    modelSelect.disabled = false;
  }

  function handleModelChange(event) {
    const selectedModel = event.target.value;
    const foundCar = carData.find(
      (car) =>
        car.year === selectedYear &&
        car.Manufacturer === selectedMake &&
        car.model === selectedModel
    );
    if (foundCar) {
      console.log("Vehicle Details Found:", foundCar);
    }
  }

  // --- Event Listeners Initialization ---
  yearSelect.addEventListener("change", handleYearChange);
  makeSelect.addEventListener("change", handleMakeChange);
  modelSelect.addEventListener("change", handleModelChange);

  // --- Start the application ---
  populateYears();
});
