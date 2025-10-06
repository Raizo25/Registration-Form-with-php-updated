document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registrationForm");

    if (!form) {
        console.error("Form not found!");
        return;
    }

    function showError(input, message) {
        if (!input) return;
        let errorMsg = input.parentNode.querySelector("small");
        if (!errorMsg) {
            errorMsg = document.createElement("small");
            errorMsg.style.color = "red";
            input.parentNode.appendChild(errorMsg);
        }
        errorMsg.textContent = message;
        errorMsg.style.display = "block";
    }

    function clearError(input) {
        if (!input) return;
        const errorMsg = input.parentNode.querySelector("small");
        if (errorMsg) errorMsg.style.display = "none";
    }

    form.addEventListener("submit", (e) => {
        let isValid = true;

        try {
            const firstName = form.querySelector("input[name='firstName']");
            const middleName = form.querySelector("input[name='middleName']");
            const lastName = form.querySelector("input[name='lastName']");
            const idNumber = form.querySelector("input[name='idNumber']");
            const technology = form.querySelector("select[name='technology']");
            const batch = form.querySelector("input[name='batch']");
            const contactNumber = form.querySelector("input[name='contactNumber']");

            if (!/^[A-Za-z\s]+$/.test(firstName.value)) {
                showError(firstName, "First name must contain only letters.");
                isValid = false;
            } else clearError(firstName);

            if (middleName.value && !/^[A-Za-z\s]+$/.test(middleName.value)) {
                showError(middleName, "Middle name must contain only letters.");
                isValid = false;
            } else clearError(middleName);

            if (!/^[A-Za-z\s]+$/.test(lastName.value)) {
                showError(lastName, "Last name must contain only letters.");
                isValid = false;
            } else clearError(lastName);

            if (technology.selectedIndex === 0) {
                showError(technology, "Please select a technology.");
                isValid = false;
            } else clearError(technology);

            if (!/^\d{2}$/.test(batch.value)) {
                showError(batch, "Batch must be 2 digits (e.g., 33).");
                isValid = false;
            } else clearError(batch);

            if (!/^\d{4}-\d{2}-\d{3}$/.test(idNumber.value)) {
                showError(idNumber, "Invalid ID format. Use YYYY-NN-NNN.");
                isValid = false;
            } else clearError(idNumber);

            if (!/^09\d{9}$/.test(contactNumber.value)) {
                showError(contactNumber, "Contact number must start with 09 and be 11 digits.");
                isValid = false;
            } else clearError(contactNumber);

        } catch (err) {
            console.error("Validation error:", err);
            isValid = true; // allow submit even if JS failed
        }

        if (!isValid) {
            e.preventDefault();
        }
    });
});
