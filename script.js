/* =====================================================
   SnapQR
   script.js
   Part 1
===================================================== */

// ---------- Elements ----------

const qrInput = document.getElementById("qrInput");
const qrType = document.getElementById("qrType");

const qrContainer = document.getElementById("qrcode");

const foreground = document.getElementById("foreground");
const background = document.getElementById("background");

const sizeSlider = document.getElementById("size");

const generateBtn = document.getElementById("generate");

const downloadPNG = document.getElementById("downloadPNG");
const downloadSVG = document.getElementById("downloadSVG");

const themeToggle = document.getElementById("themeToggle");

// ---------- Defaults ----------

let qrCode;

let qrSize = 250;

// ---------- Helper ----------

function buildQRText() {

    const value = qrInput.value.trim();

    if (!value) return "";

    switch (qrType.value) {

        case "email":
            return `mailto:${value}`;

        case "phone":
            return `tel:${value}`;

        case "sms":
            return `sms:${value}`;

        case "wifi":

            /*
             Example:
             WIFI:T:WPA;S:MyWifi;P:password;;
            */

            return value;

        default:
            return value;

    }

}

// ---------- Generate QR ----------

function generateQR() {

    const text = buildQRText();

    qrContainer.innerHTML = "";

    if (text === "") {

        qrContainer.innerHTML =
            "<p style='color:#777'>Enter something to generate a QR code.</p>";

        return;

    }

    qrCode = new QRCode(qrContainer, {

        text: text,

        width: qrSize,

        height: qrSize,

        colorDark: foreground.value,

        colorLight: background.value,

        correctLevel: QRCode.CorrectLevel.H

    });

}

// ---------- Button ----------

generateBtn.addEventListener("click", generateQR);

// ---------- Live Updates ----------

qrInput.addEventListener("input", generateQR);

qrType.addEventListener("change", generateQR);

foreground.addEventListener("input", generateQR);

background.addEventListener("input", generateQR);

sizeSlider.addEventListener("input", () => {

    qrSize = Number(sizeSlider.value);

    generateQR();

});

// ---------- Hero QR ----------

const heroQR = document.getElementById("heroQR");

new QRCode(heroQR, {

    text: "https://snapqr.com",

    width: 220,

    height: 220,

    colorDark: "#2563eb",

    colorLight: "#ffffff",

    correctLevel: QRCode.CorrectLevel.H

});/* =====================================================
   SnapQR
   script.js
   Part 2
=====================================================*/

// ---------- Download PNG ----------

downloadPNG.addEventListener("click", () => {

    const canvas = qrContainer.querySelector("canvas");

    if (!canvas) {
        alert("Please generate a QR code first.");
        return;
    }

    const link = document.createElement("a");

    link.download = "snapqr-code.png";

    link.href = canvas.toDataURL("image/png");

    link.click();

});

// ---------- SVG Button ----------

downloadSVG.addEventListener("click", () => {

    alert(
        "SVG export isn't available with the current QR library.\n\n" +
        "PNG download works now. We can upgrade to a modern library later " +
        "to support SVG, logos, rounded QR codes, and gradients."
    );

});

// ---------- Dark Mode ----------

const savedTheme = localStorage.getItem("snapqr-theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeToggle.textContent = "☀️";

}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const dark = document.body.classList.contains("dark");

    themeToggle.textContent = dark ? "☀️" : "🌙";

    localStorage.setItem(
        "snapqr-theme",
        dark ? "dark" : "light"
    );

});

// ---------- FAQ ----------

document.querySelectorAll(".faq-question").forEach(button => {

    button.addEventListener("click", () => {

        const item = button.parentElement;

        item.classList.toggle("active");

    });

});

// ---------- Enter Key ----------

qrInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        generateQR();

    }

});

// ---------- Initial QR ----------

qrInput.value = "https://example.com";

generateQR();

console.log("SnapQR loaded successfully.");