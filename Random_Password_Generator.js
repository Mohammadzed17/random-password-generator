function passwordGenerator() {
    const passwordLength = document.getElementById("passwordLength").value;

    let uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    let numbersChars = "1234567890";
    let symbolChars = "!@#$%^&*()_+-=";

    let allowedChars = "";
    let password = "";

    // Checkboxes
    if (document.getElementById("upperCase").checked) {
        allowedChars += uppercaseChars;
    }
    if (document.getElementById("lowerCase").checked) {
        allowedChars += lowercaseChars;
    }
    if (document.getElementById("Numbers").checked) {
        allowedChars += numbersChars;
    }
    if (document.getElementById("Symbols").checked) {
        allowedChars += symbolChars;
    }

    // Validation
    if (isNaN(passwordLength) || passwordLength <= 0) {
        document.getElementById("displayPassword").textContent = "Password Length should be more than 0.";
        return;
    }

    if (allowedChars.length === 0) {
        document.getElementById("displayPassword").textContent = "Please select at least one character type.";
        return;
    }

    // Generate password
    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    // Display password
    document.getElementById("displayPassword").textContent = `Your Password: ${password}`;
}
