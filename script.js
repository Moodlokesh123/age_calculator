
function calculateage() {

    const dob = document.getElementById("birthdate").value;
    const result = document.getElementById("result");

    if (dob === "") {
        result.textContent = "Please enter your date of birth";
        return;
    }

    const birthdate = new Date(dob + "T00:00:00");
    const today = new Date();

    if (birthdate > today) {
        result.textContent = "Invalid date of birth!";
        return;
    }

    let years = today.getFullYear() - birthdate.getFullYear();
    let months = today.getMonth() - birthdate.getMonth();
    let days = today.getDate() - birthdate.getDate();

    if (days < 0) {
        months--;
        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );
        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.textContent =
        "Your age is " + years + " years, " +
        months + " months, " + days + " days.";
}
