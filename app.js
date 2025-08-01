let image = new Image();

let file = document.querySelector('#upload'); 
let canvas = document.querySelector('canvas');
let ctx = canvas.getContext("2d");

let pixelSlider = document.querySelector('#pixel_input_slider');
let scaleValue = document.querySelector('#scale-value');
let slider = document.querySelector('#scale_input_slider');


let originalWidth, originalHeight;


let fileNameDisplay = document.querySelector('#fileName');


file.addEventListener("change", (e) => {
    const uploadedFile = e.target.files[0]; 

    if (uploadedFile) {
        let name = uploadedFile.name;
        if (name.length >= 16) {
            name = name.substring(0, 14) + "...";
        }
        fileNameDisplay.textContent = name;

        image.src = URL.createObjectURL(uploadedFile);

        image.onload = function() {
            originalWidth = image.width;
            originalHeight = image.height;
            drawImage(); // Draw for the first time
        };
    }
});

slider.addEventListener('input', drawImage);
pixelSlider.addEventListener('input', drawImage);

function drawImage() {
    if (!image.src || !image.complete) return;



    let scale = slider.value / 100;
    let pixelSize = pixelSlider.value;

    scaleValue.textContent = `${slider.value}%`;
    document.getElementById("pixel-value").textContent = `${pixelSlider.value}%`;


    
    let tempCanvas = document.createElement("canvas");
    let tempCtx = tempCanvas.getContext("2d");

    tempCanvas.width = pixelSize;
    tempCanvas.height = pixelSize * (originalHeight / originalWidth);
    tempCtx.drawImage(image, 0, 0, tempCanvas.width, tempCanvas.height);

    let newWidth = originalWidth * scale;
    let newHeight = originalHeight * scale;
    canvas.width = newWidth;
    canvas.height = newHeight;

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(tempCanvas, 0, 0, newWidth, newHeight);
}

document.getElementById("save-btn").addEventListener("click", function () {
  const link = document.createElement("a");
  link.download = "pixel-art.png"; // default file name
  link.href = canvas.toDataURL("image/png"); // convert canvas to data URL
  link.click(); // trigger the download
});