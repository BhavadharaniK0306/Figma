# Ex08 Event Registration Web Application
## Date:

## AIM:
To design, develop and deploy a web application for event registration using Figma UI tool.

## UI DESIGN TOOL:
Figma

## DESIGN STEPS:

### Step 1:
Use frames to represent screens or sections.

### Step 2:
Add column grids for consistent spacing and alignment.

### Step 3:
Insert shapes, text, buttons, and icons.

### Step 4:
Use Auto Layout for flexible, responsive design.

### Step 5:
Define color, text, and effect styles globally for consistency.

### Step 6:
Name layers logically and group related elements.

### Step 6:
Link frames to show navigation or interactions.

### Step 7:
Select the specific frame while generating code using Anima plugin.

## CODE:
  ## 1. HTML PROGRAM – index.html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Event Registration</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

    <!-- Navigation Bar -->
    <header>
        <nav class="navbar">
            <h2 class="logo">Event<span>ify</span></h2>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#events">Events</a></li>
                <li><a href="#register">Register</a></li>
            </ul>
        </nav>
    </header>

    <!-- Home Section -->
    <section id="home" class="hero">
        <div class="hero-content">
            <h1>Welcome to <span>EVENTIFY 2026</span></h1>
            <h2>Unleash Your Talent!</h2>
            <p>
                Join us for an exciting celebration of creativity,
                innovation, technology and talent.
            </p>
            <a href="#register" class="btn">Register Now</a>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about">
        <h2>About Our Event</h2>
        <p>
            EVENTIFY 2026 is a college-level event designed to
            encourage students to showcase their talents,
            develop new skills and connect with others.
            Participate and make unforgettable memories!
        </p>
    </section>

    <!-- Events Section -->
    <section id="events" class="events">
        <h2>Our Events</h2>

        <div class="event-container">
            <div class="event-card">
                <h3>💻 Technical Quiz</h3>
                <p>Test your technical knowledge and skills.</p>
            </div>

            <div class="event-card">
                <h3>🎨 Poster Designing</h3>
                <p>Showcase your creativity through design.</p>
            </div>

            <div class="event-card">
                <h3>💡 Project Expo</h3>
                <p>Present your innovative ideas and projects.</p>
            </div>

            <div class="event-card">
                <h3>🎤 Paper Presentation</h3>
                <p>Share your knowledge and research ideas.</p>
            </div>
        </div>
    </section>

    <!-- Registration Section -->
    <section id="register" class="registration">
        <h2>Event Registration Form</h2>
        <p>Fill in your details to participate!</p>

        <form id="registrationForm">

            <label for="name">Full Name</label>
            <input type="text" id="name"
                placeholder="Enter your full name" required>

            <label for="email">Email Address</label>
            <input type="email" id="email"
                placeholder="Enter your email" required>

            <label for="phone">Phone Number</label>
            <input type="tel" id="phone"
                placeholder="Enter your phone number"
                pattern="[0-9]{10}" required>

            <label for="college">College Name</label>
            <input type="text" id="college"
                placeholder="Enter your college name" required>

            <label for="department">Department</label>
            <select id="department" required>
                <option value="">Select Department</option>
                <option value="CSE">Computer Science</option>
                <option value="IT">Information Technology</option>
                <option value="ECE">Electronics and Communication</option>
                <option value="EEE">Electrical and Electronics</option>
                <option value="MECH">Mechanical</option>
                <option value="CIVIL">Civil</option>
                <option value="OTHER">Other</option>
            </select>

            <label for="event">Choose Your Event</label>
            <select id="event" required>
                <option value="">Select an Event</option>
                <option value="Technical Quiz">Technical Quiz</option>
                <option value="Poster Designing">Poster Designing</option>
                <option value="Project Expo">Project Expo</option>
                <option value="Paper Presentation">Paper Presentation</option>
            </select>

            <button type="submit" class="submit-btn">
                Submit Registration
            </button>

        </form>

        <div id="successMessage"></div>
    </section>

    <!-- Footer -->
    <footer>
        <p>© 2026 EVENTIFY | All Rights Reserved</p>
        <p>Designed with ❤️ for Students</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>


## 2. CSS PROGRAM – style.css
/* General Styling */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', sans-serif;
    scroll-behavior: smooth;
}

body {
    background: #f8f5ff;
    color: #292044;
}

/* Navigation Bar */
header {
    background: #241044;
    padding: 18px 8%;
    position: sticky;
    top: 0;
    z-index: 100;
}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    color: white;
    font-size: 28px;
}

.logo span {
    color: #ff79c6;
}

.navbar ul {
    display: flex;
    list-style: none;
    gap: 30px;
}

.navbar ul li a {
    text-decoration: none;
    color: white;
    font-weight: bold;
    transition: 0.3s;
}

.navbar ul li a:hover {
    color: #ff79c6;
}

/* Home Section */
.hero {
    min-height: 550px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 50px 20px;
    background: linear-gradient(135deg, #5b21b6, #c026d3, #f472b6);
    color: white;
}

.hero-content h1 {
    font-size: 45px;
    margin-bottom: 15px;
}

.hero-content h1 span {
    color: #ffe08a;
}

.hero-content h2 {
    font-size: 28px;
    margin-bottom: 20px;
}

.hero-content p {
    font-size: 18px;
    margin-bottom: 35px;
    line-height: 1.7;
}

.btn {
    display: inline-block;
    background: white;
    color: #7524a8;
    padding: 14px 30px;
    border-radius: 30px;
    text-decoration: none;
    font-weight: bold;
    transition: 0.3s;
}

.btn:hover {
    background: #ffe08a;
    transform: scale(1.05);
}

/* About Section */
.about {
    padding: 70px 10%;
    text-align: center;
}

.about h2,
.events h2,
.registration h2 {
    font-size: 32px;
    color: #7024a8;
    margin-bottom: 25px;
}

.about p {
    max-width: 800px;
    margin: auto;
    line-height: 1.8;
    font-size: 17px;
}

/* Events Section */
.events {
    padding: 70px 8%;
    text-align: center;
    background: #eee5ff;
}

.event-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 25px;
    margin-top: 35px;
}

.event-card {
    background: white;
    padding: 35px 20px;
    border-radius: 15px;
    box-shadow: 0 5px 18px rgba(0,0,0,0.1);
    transition: 0.3s;
}

.event-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 25px rgba(112,36,168,0.2);
}

.event-card h3 {
    color: #7024a8;
    margin-bottom: 15px;
}

.event-card p {
    line-height: 1.6;
}

/* Registration Section */
.registration {
    padding: 70px 20px;
    text-align: center;
}

.registration form {
    max-width: 500px;
    margin: 30px auto;
    background: white;
    padding: 35px;
    border-radius: 18px;
    box-shadow: 0 5px 25px rgba(0,0,0,0.1);
    text-align: left;
}

.registration label {
    display: block;
    margin: 15px 0 8px;
    font-weight: bold;
}

.registration input,
.registration select {
    width: 100%;
    padding: 13px;
    border: 1px solid #d5c5e8;
    border-radius: 8px;
    outline: none;
    font-size: 15px;
}

.registration input:focus,
.registration select:focus {
    border-color: #9b36cc;
    box-shadow: 0 0 5px #d8a7f5;
}

/* Submit Button */
.submit-btn {
    width: 100%;
    padding: 15px;
    margin-top: 25px;
    background: linear-gradient(135deg, #7024a8, #c026d3);
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 17px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

.submit-btn:hover {
    background: #4c167b;
}

/* Success Message */
#successMessage {
    color: green;
    font-size: 18px;
    font-weight: bold;
    margin-top: 20px;
}

/* Footer */
footer {
    background: #241044;
    color: white;
    text-align: center;
    padding: 25px;
    line-height: 1.8;
}

/* Responsive Design */
@media (max-width: 600px) {
    .navbar {
        flex-direction: column;
        gap: 15px;
    }

    .navbar ul {
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
    }

    .hero-content h1 {
        font-size: 30px;
    }

    .hero-content h2 {
        font-size: 22px;
    }

    .registration form {
        padding: 20px;
    }
}


## 3. JAVASCRIPT PROGRAM – script.js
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


## OUTPUT:
<img width="1867" height="907" alt="Screenshot 2026-12-12 200306" src="https://github.com/user-attachments/assets/48cfb7fa-5c4d-462e-95dd-90cbc963b2b3" />
<img width="1855" height="898" alt="Screenshot 2026-12-12 212052" src="https://github.com/user-attachments/assets/884927f7-ed6e-4fe3-9d3b-8088f993248a" />
<img width="1788" height="895" alt="Screenshot 2026-12-12 212143" src="https://github.com/user-attachments/assets/d345db12-5802-4fa5-a234-0ca94b24b067" />


## RESULT:
The program to design, develop and deploy a web application for event registration using Figma UI tool is completed successfully.
