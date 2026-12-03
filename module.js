// Constants
export const DEFAULT_SEGMENTATION = "15";

const DEFAULT_VEHICLE_TYPE_ARRAY = [
    "Motorcycle / Motor-bicycle",
    "Motorrela / Motor-tricycle",
    "Passenger car",
    "Taxi",
    "Van",
    "Jeep",
    "Passenger and goods utility and small bus",
    "Rigid truck, 2 axles",
    "Large bus",
    "Rigid truck, 3+ axles",
    "Truck semi-trailer, 3 and 4 axles",
    "Truck semi-trailer, 5+ axles",
    "Truck trailers, 4 axles",
    "Truck Trailers, 5+ axles"
];
export const DEFAULT_VEHICLE_TYPES = DEFAULT_VEHICLE_TYPE_ARRAY.join("\n");

function toggleTheme() {
    const theme = window.localStorage.getItem("theme") == "dark" ? "light" : "dark";
    window.localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
}

export function setupTheme() {
    document.documentElement.setAttribute("data-theme", window.localStorage.getItem("theme") ?? "light");
    document.getElementById("theme-button").addEventListener("click", toggleTheme);
}
