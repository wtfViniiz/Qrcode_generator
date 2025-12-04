const container = document.querySelector(".container");
const qrCodeBtn = document.querySelector("#generate-btn");
const qrCodeInput = document.querySelector('#qr-header input');
const qrCodeImg = document.querySelector("#qr-code img");

function generate() {
    const value = qrCodeInput.value.trim();
    if (!value) return;
    qrCodeBtn.textContent = "Gerando Qr Code...";
    qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(value)}`;
    qrCodeImg.onload = () => {
        qrCodeBtn.textContent = "Gerar Qr Code";
    };
    container.classList.add("active");
}

qrCodeBtn.addEventListener("click", generate);