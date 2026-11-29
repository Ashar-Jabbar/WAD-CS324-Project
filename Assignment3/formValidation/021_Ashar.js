const form = document.getElementById("wardrobeForm");

const itemName = document.getElementById("itemName");
const category = document.getElementById("category");
const colour = document.getElementById("colour");
const price = document.getElementById("price");
const photo = document.getElementById("photo");
const preview = document.getElementById("imagePreview");

const successMessage = document.getElementById("successMessage");

const itemNameRegex = /^[A-Za-z][A-Za-z0-9 ]{1,39}$/;
const colourRegex = /^[A-Za-z ]{2,25}$/;

function showError(field, message) {
    document.getElementById(field + "Error").textContent = message;

    const input = document.getElementById(field);

    if (input) {
        input.classList.add("invalid");
        input.classList.remove("valid");
        input.setAttribute("aria-invalid", "true");
    }
}

function showValid(field) {
    document.getElementById(field + "Error").textContent = "";

    const input = document.getElementById(field);

    if (input) {
        input.classList.remove("invalid");
        input.classList.add("valid");
        input.setAttribute("aria-invalid", "false");
    }
}

function validateItemName() {
    const value = itemName.value.trim();

    if (value === "") {
        showError("itemName", "Item name is required.");
        return false;
    }

    if (!itemNameRegex.test(value)) {
        showError("itemName", "Use 2-40 letters, numbers or spaces. Start with a letter.");
        return false;
    }

    showValid("itemName");
    return true;
}

function validateCategory() {
    if (category.value === "") {
        showError("category", "Please select a clothing category.");
        return false;
    }

    showValid("category");
    return true;
}

function validateColour() {
    const value = colour.value.trim();

    if (value === "") {
        showError("colour", "Main colour is required.");
        return false;
    }

    if (!colourRegex.test(value)) {
        showError("colour", "Enter a colour using 2-25 letters and spaces.");
        return false;
    }

    showValid("colour");
    return true;
}

function validateSeason() {
    const selected = document.querySelector('input[name="season"]:checked');

    if (!selected) {
        document.getElementById("seasonError").textContent =
            "Please select a season.";
        return false;
    }

    document.getElementById("seasonError").textContent = "";
    return true;
}

function validateType() {
    const selected = document.querySelectorAll('input[name="type"]:checked');

    if (selected.length === 0) {
        document.getElementById("typeError").textContent =
            "Select at least one clothing type.";
        return false;
    }

    document.getElementById("typeError").textContent = "";
    return true;
}

function validatePrice() {
    const value = price.value.trim();
    const amount = Number(value);

    if (value === "") {
        showError("price", "Purchase price is required.");
        return false;
    }

    if (!Number.isFinite(amount) || amount < 0 || amount > 10000000) {
        showError("price", "Enter a valid price between 0 and 10,000,000 PKR.");
        return false;
    }

    showValid("price");
    return true;
}

function validatePhoto() {
    const file = photo.files[0];

    if (!file) {
        document.getElementById("photoError").textContent =
            "Please upload a clothing image.";
        return false;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        document.getElementById("photoError").textContent =
            "Only JPG, PNG and WEBP images are allowed.";
        return false;
    }

    if (file.size > 5 * 1024 * 1024) {
        document.getElementById("photoError").textContent =
            "Image size must not exceed 5 MB.";
        return false;
    }

    document.getElementById("photoError").textContent = "";
    return true;
}

itemName.addEventListener("blur", validateItemName);
category.addEventListener("change", validateCategory);
colour.addEventListener("blur", validateColour);
price.addEventListener("blur", validatePrice);
photo.addEventListener("change", () => {
    validatePhoto();

    const file = photo.files[0];

    if (file && ["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        preview.src = URL.createObjectURL(file);
        preview.style.display = "block";
    } else {
        preview.removeAttribute("src");
        preview.style.display = "none";
    }
});

itemName.addEventListener("focus", () => {
    successMessage.textContent = "";
});

colour.addEventListener("focus", () => {
    successMessage.textContent = "";
});

document.querySelectorAll('input[name="season"]').forEach(radio => {
    radio.addEventListener("change", validateSeason);
});

document.querySelectorAll('input[name="type"]').forEach(checkbox => {
    checkbox.addEventListener("change", validateType);
});

form.addEventListener("submit", event => {
    event.preventDefault();

    const results = [
        validateItemName(),
        validateCategory(),
        validateColour(),
        validateSeason(),
        validateType(),
        validatePrice(),
        validatePhoto()
    ];

    if (results.every(result => result === true)) {
        const selectedSeason =
            document.querySelector('input[name="season"]:checked').value;

        const selectedTypes = Array.from(
            document.querySelectorAll('input[name="type"]:checked')
        ).map(input => input.value);

        const confirmation =
        `${itemName.value.trim()} has been successfully registered! ` +
        `Category: ${category.value}. Season: ${selectedSeason}. ` +
        `Types: ${selectedTypes.join(", ")}. Price: PKR ${price.value}.`;

        form.reset();
        successMessage.textContent = confirmation;

        document.querySelectorAll(".valid, .invalid").forEach(input => {
            input.classList.remove("valid", "invalid");
            input.removeAttribute("aria-invalid");
        });

        document.querySelectorAll(".error").forEach(error => {
            error.textContent = "";
        });

        preview.removeAttribute("src");
        preview.style.display = "none";
    } else {
        successMessage.textContent = "";

        const firstInvalid = form.querySelector(".invalid");

        if (firstInvalid) {
            firstInvalid.focus();
        }
    }
});

form.addEventListener("reset", () => {
    successMessage.textContent = "";

    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    document.querySelectorAll(".valid, .invalid").forEach(input => {
        input.classList.remove("valid", "invalid");
        input.removeAttribute("aria-invalid");
    });

    preview.removeAttribute("src");
    preview.style.display = "none";
});
