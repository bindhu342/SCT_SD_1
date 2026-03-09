let history = JSON.parse(localStorage.getItem("tempHistory")) || [];

function convertTemperature() {
    const inputField = document.getElementById("temperature");
    const temp = parseFloat(inputField.value);
    const from = document.getElementById("fromUnit").value;
    const to = document.getElementById("toUnit").value;
    const resultBox = document.getElementById("result");

    if (isNaN(temp)) {
        resultBox.innerHTML = "⚠ Enter a valid number";
        return;
    }

    // Logic: Convert to Celsius first
    let celsius = (from === "C") ? temp : (from === "F") ? (temp - 32) * 5/9 : temp - 273.15;
    
    // Logic: Convert to Target Unit
    let result = (to === "C") ? celsius : (to === "F") ? (celsius * 9/5) + 32 : celsius + 273.15;

    // Dynamic Emoji Logic
    let emoji = "🌡️";
    let themeColor = "#a29bfe"; // Default Purple

    if (celsius <= 10) {
        emoji = "❄️";
        themeColor = "#4facfe"; // Blue for cold
    } else if (celsius > 30) {
        emoji = "🔥";
        themeColor = "#e056fd"; // Violet for warm
    }

    const output = `${emoji} ${temp}°${from} ➔ ${result.toFixed(2)}°${to}`;
    
    resultBox.style.color = themeColor;
    resultBox.innerHTML = output;

    saveToHistory(output, themeColor);
}

function saveToHistory(entry, color) {
    history.unshift({ text: entry, color: color });
    if (history.length > 5) history.pop();
    localStorage.setItem("tempHistory", JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    const list = document.getElementById("historyList");
    const section = document.getElementById("historySection");
    
    if (history.length > 0) {
        section.style.display = "block";
        list.innerHTML = history.map(item => 
            `<li style="border-left-color: ${item.color}">${item.text}</li>`
        ).join('');
    } else {
        section.style.display = "none";
    }
}

function clearHistory() {
    history = [];
    localStorage.removeItem("tempHistory");
    renderHistory();
}

function swapUnits() {
    const from = document.getElementById("fromUnit");
    const to = document.getElementById("toUnit");
    [from.value, to.value] = [to.value, from.value];
}

// Fixed Enter Key Listener
document.getElementById("temperature").addEventListener("keypress", (e) => {
    if (e.key === "Enter") convertTemperature();
});

window.onload = renderHistory;