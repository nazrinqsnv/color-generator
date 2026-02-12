// Elements
const redSlider = document.getElementById('redSlider');
const greenSlider = document.getElementById('greenSlider');
const blueSlider = document.getElementById('blueSlider');
const alphaSlider = document.getElementById('alphaSlider');

const redValueSpan = document.getElementById('redValue');
const greenValueSpan = document.getElementById('greenValue');
const blueValueSpan = document.getElementById('blueValue');
const alphaValueSpan = document.getElementById('alphaValue');

const colorBox = document.getElementById('color-box');
const copyButton = document.getElementById('copyButton');
const inputTypeRGBValue = document.getElementById('inputType');

// Event Listeners
redSlider.addEventListener('input', updateColor);
greenSlider.addEventListener('input', updateColor);
blueSlider.addEventListener('input', updateColor);
alphaSlider.addEventListener('input', updateColor);
copyButton.addEventListener('click', copyColorValue);

// Update Color
function updateColor() {
    const r = redSlider.value;
    const g = greenSlider.value;
    const b = blueSlider.value;
    const a = (alphaSlider.value / 100).toFixed(2);

    const rgbaColor = `rgba(${r}, ${g}, ${b}, ${a})`;

    colorBox.style.backgroundColor = rgbaColor;

    redValueSpan.textContent = r;
    greenValueSpan.textContent = g;
    blueValueSpan.textContent = b;
    alphaValueSpan.textContent = alphaSlider.value;

    inputTypeRGBValue.textContent = rgbaColor;
}

// Copy Color to Clipboard
function copyColorValue() {
    const color = inputTypeRGBValue.textContent;
    navigator.clipboard.writeText(color)
    .then(() => {
        alert(`Copied to clipboard: ${color}`);
    })
    .catch(err => {
        console.error('Failed to copy: ', err);
    });
}

// Initialize
updateColor();
