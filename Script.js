let filters = {
    brightness: { type: "range", id: "brightness", name: "Brightness", min: 0, max: 200, value: 100 },
    contrast:   { type: "range", id: "contrast", name: "Contrast", min: 0, max: 200, value: 100 },
    saturation: { type: "range", id: "saturation", name: "Saturation", min: 0, max: 200, value: 100 },
    grayscale:  { type: "range", id: "grayscale", name: "Grayscale", min: 0, max: 100, value: 0 },
    inversion:  { type: "range", id: "inversion", name: "Inversion", min: 0, max: 100, value: 0 },
    blur:       { type: "range", id: "blur", name: "Blur", min: 0, max: 20, value: 0 },
    opacity:    { type: "range", id: "opacity", name: "Opacity", min: 0, max: 100, value: 100 },
    sepia:      { type: "range", id: "sepia", name: "Sepia", min: 0, max: 100, value: 0 },
    hueRotate:  { type: "range", id: "hueRotate", name: "Hue Rotate", min: 0, max: 360, value: 0 }
};

const scrollControls = document.querySelector("#scroll_controls");
const canvas = document.querySelector("#canvas_object");
const ctx = canvas.getContext("2d");
const addButton = document.querySelector("#ADD_IMAGE");

const img = new Image();

const fileInput = document.createElement("input");
fileInput.type = "file";
fileInput.accept = "image/*";
fileInput.hidden = true;
document.body.appendChild(fileInput);

addButton.addEventListener("click", () => {
    fileInput.click();
});

fileInput.addEventListener("change", (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
        img.src = reader.result;
    };

    reader.readAsDataURL(file);

});

img.onload = () => {

    canvas.width = img.width;
    canvas.height = img.height;

    drawImage();

};
function Object_loader(){
Object.values(filters).forEach(createFilter);
}

function drawImage() {

    if (!img.src) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.filter = `
        brightness(${filters.brightness.value}%)
        contrast(${filters.contrast.value}%)
        saturate(${filters.saturation.value}%)
        grayscale(${filters.grayscale.value}%)
        invert(${filters.inversion.value}%)
        blur(${filters.blur.value}px)
        opacity(${filters.opacity.value}%)
        sepia(${filters.sepia.value}%)
        hue-rotate(${filters.hueRotate.value}deg)
    `;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
}

function createFilter(filter) {

    const div = document.createElement("div");
    div.classList.add("scroll_control_choices");

    const label = document.createElement("label");
    label.textContent = filter.name;
    label.setAttribute("for", filter.id);

    const input = document.createElement("input");
    input.type = filter.type;
    input.id = filter.id;
    input.name = filter.id;
    input.min = filter.min;
    input.max = filter.max;
    input.value = filter.value;

    input.addEventListener("input", () => {

        filter.value = input.value;
        drawImage();

    });

    div.appendChild(label);
    div.appendChild(input);

    scrollControls.appendChild(div);

    

}
Object_loader()

const reset = document.querySelector("#RESET_FILTERS");



reset.addEventListener("click", () => {

    filters.brightness.value = 100;
    filters.contrast.value = 100;
    filters.saturation.value = 100;
    filters.grayscale.value = 0;
    filters.inversion.value = 0;
    filters.blur.value = 0;
    filters.opacity.value = 100;
    filters.sepia.value = 0;
    filters.hueRotate.value = 0;

    scrollControls.innerHTML=""
    Object_loader()
    drawImage();
});
