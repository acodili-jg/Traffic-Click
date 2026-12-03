import { DEFAULT_SEGMENTATION, DEFAULT_VEHICLE_TYPES, setupTheme } from '../module.js';

// References
const form = document.getElementById("configuration");
const resetButton = document.getElementById("reset-button");

// Main Code Execution
form.elements.segmentation.value =
    window.localStorage.getItem("segmentation") ?? DEFAULT_SEGMENTATION;
const originalVehicleTypes = (
    form.elements.vehicleTypes.value =
        window.localStorage.getItem("vehicleTypes") ?? DEFAULT_VEHICLE_TYPES
).split("\n");

resetButton.addEventListener("click", event => {
    form.elements.segmentation.value = DEFAULT_SEGMENTATION;
    form.elements.vehicleTypes.value = DEFAULT_VEHICLE_TYPES;
});

form.addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const vehicleTypeSet = new Set(data.get("vehicleTypes").split("\n"));
    const removed = originalVehicleTypes.filter(item => !vehicleTypeSet.has(item));

    if (
        removed.length == 0
        || window.confirm(`You are about to remove ${removed.length} existing vehicle type(s): ${removed.map(item => `\n - ${item}`).join()}\nTheir corresponding counter data will be lost.\n\nWould you still like to continue?`)
    ) {
        [ "segmentation", "vehicleTypes" ].forEach(key => {
            window.localStorage.setItem(key, data.get(key))
        })

        window.location.href = (new URL("../counter/index.html", document.location)).href
    }
});

setupTheme();
