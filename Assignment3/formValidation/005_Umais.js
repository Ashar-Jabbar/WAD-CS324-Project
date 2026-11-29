document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("style-profile-form");
    const fullNameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const ageInput = document.getElementById("age");
    const occasionSelect = document.getElementById("occasion");
    const fitSelect = document.getElementById("fit");
    const resultBox = document.getElementById("profile-result");

    // Regular Expressions (Chapter 10, Section 10.2)
    const nameRegex = /^[A-Za-z\s]{3,50}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRegex = /^(\+92|0)?3\d{2}-?\d{7}$/;

    function setError(inputEl, errorId, message) {
        const errorSpan = document.getElementById(errorId);
        errorSpan.textContent = message;
        if (inputEl) {
            if (message) {
                inputEl.classList.add("invalid");
            } else {
                inputEl.classList.remove("invalid");
            }
        }
    }

    function validateFullName() {
        const value = fullNameInput.value.trim();
        if (value === "") {
            setError(fullNameInput, "error-full-name", "Full name is required.");
            return false;
        }
        if (!nameRegex.test(value)) {
            setError(fullNameInput, "error-full-name", "Enter 3–50 alphabetic characters only.");
            return false;
        }
        setError(fullNameInput, "error-full-name", "");
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        if (value === "") {
            setError(emailInput, "error-email", "Email address is required.");
            return false;
        }
        if (!emailRegex.test(value)) {
            setError(emailInput, "error-email", "Enter a valid email address (e.g., name@domain.com).");
            return false;
        }
        setError(emailInput, "error-email", "");
        return true;
    }

    function validatePhone() {
        const value = phoneInput.value.trim();
        if (value === "") {
            setError(phoneInput, "error-phone", "Phone number is required.");
            return false;
        }
        if (!phoneRegex.test(value)) {
            setError(phoneInput, "error-phone", "Enter a valid mobile number (e.g., 0300-1234567 or +923001234567).");
            return false;
        }
        setError(phoneInput, "error-phone", "");
        return true;
    }

    function validateAge() {
        const rawValue = ageInput.value.trim();
        const ageNum = Number(rawValue);
        if (rawValue === "") {
            setError(ageInput, "error-age", "Age is required.");
            return false;
        }
        if (!Number.isInteger(ageNum) || ageNum < 13 || ageNum > 100) {
            setError(ageInput, "error-age", "Age must be a whole number between 13 and 100.");
            return false;
        }
        setError(ageInput, "error-age", "");
        return true;
    }

    function validateStyle() {
        const selectedStyle = document.querySelector('input[name="style"]:checked');
        if (!selectedStyle) {
            setError(null, "error-style", "Please select a preferred clothing style.");
            return false;
        }
        setError(null, "error-style", "");
        return true;
    }

    function validateColors() {
        const checkedColors = document.querySelectorAll('input[name="colors"]:checked');
        if (checkedColors.length < 2) {
            setError(null, "error-colors", "Please select at least 2 favourite colours for outfit pairing.");
            return false;
        }
        setError(null, "error-colors", "");
        return true;
    }

    function validateOccasion() {
        if (occasionSelect.value === "") {
            setError(occasionSelect, "error-occasion", "Please choose your primary occasion.");
            return false;
        }
        setError(occasionSelect, "error-occasion", "");
        return true;
    }

    function validateFit() {
        if (fitSelect.value === "") {
            setError(fitSelect, "error-fit", "Please select your preferred outfit fit.");
            return false;
        }
        setError(fitSelect, "error-fit", "");
        return true;
    }

    // Real-time feedback listeners (Chapter 9, Section 9.4.3)
    fullNameInput.addEventListener("input", validateFullName);
    emailInput.addEventListener("input", validateEmail);
    phoneInput.addEventListener("input", validatePhone);
    ageInput.addEventListener("input", validateAge);
    occasionSelect.addEventListener("change", validateOccasion);
    fitSelect.addEventListener("change", validateFit);

    document.querySelectorAll('input[name="style"]').forEach(radio => {
        radio.addEventListener("change", validateStyle);
    });

    document.querySelectorAll('input[name="colors"]').forEach(checkbox => {
        checkbox.addEventListener("change", validateColors);
    });

    // Generate tailored outfit recommendation based on validated inputs
    function getOutfitRecommendation(style, colors, occasion, fit) {
        const primaryColor = colors[0];
        const secondaryColor = colors[1];

        if (occasion === "Formal Event / Dinner" || style === "Formal") {
            return `${fit} ${primaryColor} button-down shirt paired with tailored ${secondaryColor} trousers and polished leather loafers.`;
        }
        if (occasion === "Gym / Activewear") {
            return `${fit} breathable ${primaryColor} athletic tee paired with ${secondaryColor} joggers and supportive trainers.`;
        }
        if (style === "Streetwear") {
            return `${fit} ${primaryColor} layered hoodie over a clean tee, paired with ${secondaryColor} cargo pants and sneakers.`;
        }
        return `${fit} ${primaryColor} overshirt or oxford top paired with ${secondaryColor} chinos for a versatile ${occasion.toLowerCase()} look.`;
    }

    // Form submit handler
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const isNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isAgeValid = validateAge();
        const isStyleValid = validateStyle();
        const isColorsValid = validateColors();
        const isOccasionValid = validateOccasion();
        const isFitValid = validateFit();

        const allValid =
            isNameValid &&
            isEmailValid &&
            isPhoneValid &&
            isAgeValid &&
            isStyleValid &&
            isColorsValid &&
            isOccasionValid &&
            isFitValid;

        if (!allValid) {
            resultBox.classList.add("hidden");
            const firstInvalid = form.querySelector(".invalid");
            if (firstInvalid) {
                firstInvalid.focus();
            }
            return;
        }

        const selectedStyle = document.querySelector('input[name="style"]:checked').value;
        const selectedColors = Array.from(
            document.querySelectorAll('input[name="colors"]:checked')
        ).map(cb => cb.value);

        const recommendation = getOutfitRecommendation(
            selectedStyle,
            selectedColors,
            occasionSelect.value,
            fitSelect.value
        );

        resultBox.innerHTML = "";

        const heading = document.createElement("h2");
        heading.textContent = `Style Profile Saved for ${fullNameInput.value.trim()}`;

        const contactLine = document.createElement("p");
        contactLine.textContent = `Contact: ${emailInput.value.trim()} | ${phoneInput.value.trim()} (Age: ${ageInput.value.trim()})`;

        const prefsLine = document.createElement("p");
        prefsLine.textContent = `Preferences: ${selectedStyle} • ${fitSelect.value} • ${occasionSelect.value} • Palette: ${selectedColors.join(", ")}`;

        const recLine = document.createElement("p");
        recLine.textContent = `VISION Outfit Suggestion: ${recommendation}`;

        resultBox.append(heading, contactLine, prefsLine, recLine);
        resultBox.classList.remove("hidden");
    });

    // Clear errors and result card on reset
    form.addEventListener("reset", () => {
        setTimeout(() => {
            document.querySelectorAll(".error-msg").forEach(span => {
                span.textContent = "";
            });
            document.querySelectorAll(".invalid").forEach(el => {
                el.classList.remove("invalid");
            });
            resultBox.classList.add("hidden");
            resultBox.innerHTML = "";
        }, 0);
    });
});