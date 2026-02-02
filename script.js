let historyList = document.getElementById("historyList");

let display = document.getElementById("display");
let isDegree = true;
function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
}

        addToHistory(expression + " = " + result);
        display.value = result;
    } catch {
        display.value = "Error";
    }
}

function toggleDegRad() {
    isDegree = !isDegree;
    document.getElementById("mode").innerText = isDegree ? "DEG" : "RAD";
}

function square() {
    try {
        let value = eval(display.value);
        display.value = value * value;
    } catch {
        display.value = "Error";
    }
}

function multiplicativeinverse() {
    try {
        let value = eval(display.value);
        display.value = 1 / value;
        } catch {
        display.value = "Error";
    }
}

function euler() {
    try {
        let value = eval(display.value);
        display.value = 2.71828 * value;
        } catch {
            display.value = "Error";
        }
}

function pie() {
    try {
        let value = eval(display.value);
        display.value = 3.14 * value;
    } catch {
        display.value = "Error";
    }
}

function percentage() {
    try {
        let value = eval(display.value);
        display.value = value / 100;
    } catch {
        display.value = "Error";
    }
}

function sin() {
    safeTrig(Math.sin);
}

function cos() {
    safeTrig(Math.cos);
}

function tan() {
    safeTrig(Math.tan);
}

function safeTrig(func) {
    if (display.value.trim() === "") return;

    try {
        let value = Number(display.value);
        if (isNaN(value)) {
            display.value = "Error";
            return;
        }

        let angle = isDegree ? value * Math.PI / 180 : value;
        let result = func(angle);

        display.value = result.toFixed(5);
    } catch {
        display.value = "Error";
    }
}
function asin() {
    safeInverseTrig(Math.asin);
}

function acos() {
    safeInverseTrig(Math.acos);
}

function atan() {
    safeInverseTrig(Math.atan);
}

function safeInverseTrig(func) {
    if (display.value.trim() === "") return;

    try {
        let value = Number(display.value);
        if (isNaN(value)) {
            display.value = "Error";
            return;
        }

        let result = func(value);
        let finalResult = isDegree
            ? result * 180 / Math.PI
            : result;

        display.value = finalResult.toFixed(5);
    } catch {
        display.value = "Error";
    }
}
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (!isNaN(key) || key === ".") {
        appendValue(key);
    }

    if (key === "+" || key === "-" || key === "*" || key === "/") {
        appendValue(key);
    }

    if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        deleteLast();
    }

    if (key === "Delete") {
        clearDisplay();
    }

    if (key === "s") sin();
    if (key === "c") cos();
    if (key === "t") tan();
});
let memory = 0;

function memoryClear() {
    memory = 0;
}

function memoryRecall() {
    display.value = memory;
}

function memoryAdd() {
    try {
        let value = Number(display.value);
        if (!isNaN(value)) {
            memory += value;
        }
    } catch {}
}

function memorySubtract() {
    try {
        let value = Number(display.value);
        if (!isNaN(value)) {
            memory -= value;
        }
    } catch {}
}
function addToHistory(text) {
    let li = document.createElement("li");
    li.textContent = text;
    li.onclick = () => {
        display.value = text.split("=")[1].trim();
    };
    historyList.prepend(li);
}
function factorial() {
    if (display.value.trim() === "") return;

    let n = Number(display.value);

    if (!Number.isInteger(n) || n < 0) {
        display.value = "Error";
        return;
    }

    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    display.value = result;
}
function log10() {
    if (display.value.trim() === "") return;

    let value = Number(display.value);

    if (value <= 0 || isNaN(value)) {
        display.value = "Error";
        return;
    }

    display.value = Math.log10(value).toFixed(5);
}
function toggleTheme() {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
}
function clearHistory() {
    historyList.innerHTML = "";
}
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js")
        .then(() => console.log("Service Worker Registered"))
        .catch(err => console.log("SW Error", err));
}


