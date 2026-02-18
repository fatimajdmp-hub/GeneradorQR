const qrText = document.getElementById("qr-text");
const qrImage = document.getElementById("qr-image");
const imgBox = document.getElementById("img-box");

const generateQR = () => {
    if (qrText.value.trim().length > 0) {
        qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrText.value;
        imgBox.style.display = "block";
        imgBox.classList.add("show-img");
        qrText.classList.remove("error");
    } else {
        qrText.classList.add("error");
        imgBox.classList.remove("show-img");
        imgBox.style.display = "none";
    }
};