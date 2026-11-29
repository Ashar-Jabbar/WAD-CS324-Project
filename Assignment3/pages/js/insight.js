import { loadLazyImages } from "./shared.js";

const photoInput = document.getElementById("photo");
const preview = document.getElementById("preview");
const form = document.getElementById("upload-form");
const message = document.getElementById("message");

photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];

    if (!file) return;

    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
    message.textContent = "Image preview loaded.";
});

form.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const category = document.getElementById("category").value;

    message.textContent = `Preview: ${name} - ${category}`;
});

loadLazyImages();
