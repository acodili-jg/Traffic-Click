import { DEFAULT_VEHICLE_TYPES, setupTheme } from '../module.js';

const buttonLabels = (
    window.localStorage.getItem("vehicleTypes") ?? DEFAULT_VEHICLE_TYPES
).split("\n").filter(x => x);

// References
const panel = document.getElementById("panel");
const clearButton = document.getElementById("navClear");
const exportButton = document.getElementById("navExport");

// Main Code Execution
let countHere = JSON.parse(window.localStorage.getItem("data-v2") ?? "{}");

// Create buttons dynamically with grid auto-fit
if (buttonLabels.length != 0) {
    // Clear previous changes
    panel.innerHTML = "";

    buttonLabels.forEach(label => {
        const ref = countHere[label] ??= {
            "minus": [],
            "plus": [],
        };

        const header = document.createElement("h3");
        header.classList.add("title");
        header.textContent = label;

        const dateSpan = document.createElement("span");
        dateSpan.classList.add("date");
        dateSpan.textContent =
            [ref.minus.at(-1), ref.plus.at(-1)]
                .filter(x => x)
                .toSorted()
                .map(x => new Date(x).toLocaleString())
                .at(-1)
                ?? "";

        const countSpan = document.createElement("span");
        countSpan.classList.add("count");
        countSpan.textContent = `${ref.plus.length - ref.minus.length}`;

        const listeners = Object.fromEntries(Object.entries(ref).map(([key, array]) => [key, () => {
            const now = new Date();
            array.push(now.toISOString());
            dateSpan.textContent = now.toLocaleString();
            countSpan.textContent = `${ref.plus.length - ref.minus.length}`;
            window.localStorage.setItem("data-v2", JSON.stringify(countHere));
        }]));

        const container = document.createElement("div");

        const buttons = [
            ["left", "minus", "red"],
            ["center", "plus", "green"],
            ["right", "minus", "red"],
        ].map(([key, buttonClass, buttonColor]) => {
            const theButton = document.createElement("button");
            theButton.classList.add(buttonClass);
            theButton.classList.add(buttonColor);
            theButton.addEventListener("click", listeners[buttonClass]);

            container.appendChild(theButton);

            return [key, theButton];
        });

        const { center: plusButton } = Object.fromEntries(buttons);
        plusButton.appendChild(header);
        plusButton.appendChild(dateSpan);
        plusButton.appendChild(countSpan);

        panel.appendChild(container);
    });
} else {
    panel.textContent = "To initialize the counter, set-up vehicle types by clicking the 'Configure' button at the bottom.";
}

clearButton.addEventListener("click", () => {
    if (window.confirm("Do you want clear counter data?\nThis action cannot be undone.")) {
        window.localStorage.removeItem("data-v2")
        window.location.reload()
    }
});

// TODO: rushed, must be redone
exportButton.addEventListener("click", () => {
    const rows = [
        buttonLabels.flatMap(label => [label, label]),
        buttonLabels.flatMap(() => ["Plus", "Minus"]),
    ];

    const columns = buttonLabels.flatMap(label => {
        const ref = countHere[label] ?? { plus: [], minus: [] };
        return [ref.plus ?? [], ref.minus ?? []];
    });

    const maxRows = Math.max(0, ...columns.map(column => column.length));

    for (let rowIndex = 0; rowIndex < maxRows; rowIndex++) {
        rows.push(columns.map(column => column[rowIndex] ?? ""));
    }

    const tsv = rows.map(row => row.join("\t")).join("\r\n");
    const blob = new Blob([tsv], {
        type: "text/tab-separated-values;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vehicle_counts.tsv";
    a.click();

    setTimeout(() => URL.revokeObjectURL(url), 0);
});

setupTheme();
