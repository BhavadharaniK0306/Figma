
const registrationForm = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

registrationForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const college = document.getElementById("college").value.trim();
    const department = document.getElementById("department").value;
    const selectedEvent = document.getElementById("event").value;

    // Check empty fields
    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        college === "" ||
        department === "" ||
        selectedEvent === ""
    ) {
        alert("Please fill in all the fields!");
        return;
    }

    // Validate phone number
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    // Display success message
    successMessage.textContent =
        "🎉 Congratulations, " + name +
        "! Your registration for " + selectedEvent +
        " has been completed successfully!";

    // Reset form
    registrationForm.reset();

    // Scroll to success message
    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
