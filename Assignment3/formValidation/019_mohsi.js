
let form = document.getElementById("feedbackForm");
let name = document.getElementById("name");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let category = document.getElementById("category");
let items = document.getElementById("items");
let message = document.getElementById("message");

let inputs = [name, email, phone, category, items, message];

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let phonePattern = /^03[0-9]{9}$/;

function showError(input, text) {
    input.classList.add("error");
    input.classList.remove("success");
    input.nextElementSibling.textContent = text;
}

function showSuccess(input) {
    input.classList.remove("error");
    input.classList.add("success");
    input.nextElementSibling.textContent = "";
}

function validateField(input) {

    if (input.value.trim() === "") {
        showError(input, "This field is required.");
        return false;
    }

    if (input === email && !emailPattern.test(input.value)) {
        showError(input, "Enter a valid email address.");
        return false;
    }

    if (input === phone && !phonePattern.test(input.value)) {
        showError(input, "Enter a valid Pakistani phone number.");
        return false;
    }

    if (input === items &&
        (Number(input.value) < 1 ||
         Number(input.value) > 20)) {
        showError(input, "Enter a number between 1 and 20.");
        return false;
    }

    showSuccess(input);
    return true;
}

inputs.forEach(function(input) {
    input.addEventListener("focus", function() {
        input.style.backgroundColor = "#fdf5f0";
    });
});

inputs.forEach(function(input) {
    input.addEventListener("blur", function() {
        input.style.backgroundColor = "white";
        validateField(input);
    });
});

inputs.forEach(function(input) {
    input.addEventListener("change", function() {
        validateField(input);
    });
});

document.querySelectorAll('input[name="rating"]').forEach(
    function(radio) {
        radio.addEventListener("change", function() {
            document.getElementById("ratingError").textContent = "";
        });
    }
);

form.addEventListener("submit", function(e) {

    e.preventDefault();

    let valid = true;

    inputs.forEach(function(input) {
        if (!validateField(input)) {
            valid = false;
        }
    });

    let rating = document.querySelector(
        'input[name="rating"]:checked'
    );

    let ratingError = document.getElementById("ratingError");

    if (!rating) {
        ratingError.textContent = "Please select a rating.";
        valid = false;
    } else {
        ratingError.textContent = "";
    }

    if (valid) {
        alert("Thank you! Your feedback has been submitted.");

        form.reset();

        inputs.forEach(function(input) {
            input.classList.remove("success", "error");
        });

    } else {
        alert("Please correct the errors before submitting.");
    }

});
