// Get the registration form
const registrationForm = document.getElementById("registrationForm");

// Get the success message section
const successMessage = document.getElementById("successMessage");

// Handle form submission
registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student details
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const college = document.getElementById("college").value;
    const department = document.getElementById("department").value;
    const selectedEvent = document.getElementById("event").value;

    // Display success message
    successMessage.innerHTML = `
        🎉 Registration Successful! <br><br>
        Thank you, ${name}! <br>
        Your registration for ${selectedEvent} is confirmed. <br><br>
        We look forward to seeing you at EVENTIFY 2026!
    `;

    // Clear the form
    registrationForm.reset();

    // Scroll to success message
    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});