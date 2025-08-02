function validateLoginForm(name, age) {
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!name || !nameRegex.test(name.trim())) {
        return { success: false, message: "Please enter a valid name." };
    }
    const ageNum = Number(age);
    if (isNaN(ageNum) || ageNum < 18) {
        return { success: false, message: "You must be at least 18 years old to login." };
    }
    return { success: true, message: "Login successful!" };
}
const result = validateLoginForm("John Doe", 20);