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



## OUTPUT:
<img width="1867" height="907" alt="Screenshot 2026-12-12 200306" src="https://github.com/user-attachments/assets/48cfb7fa-5c4d-462e-95dd-90cbc963b2b3" />
<img width="1855" height="898" alt="Screenshot 2026-12-12 212052" src="https://github.com/user-attachments/assets/884927f7-ed6e-4fe3-9d3b-8088f993248a" />
<img width="1788" height="895" alt="Screenshot 2026-12-12 212143" src="https://github.com/user-attachments/assets/d345db12-5802-4fa5-a234-0ca94b24b067" />


## RESULT:
The program to design, develop and deploy a web application for event registration using Figma UI tool is completed successfully.
