# EX09 – Event Registration Web Application

## DATE:8-12-2026
 

## AIM:
To design, develop and deploy a web application for event registration using Figma, HTML, CSS and JavaScript.

## DESIGN STEPS:

**Step 1:** Create a new frame in Figma.

**Step 2:** Select any one preset size of your choice.

**Step 3:** Select the required shapes and design elements.

**Step 4:** Import images as needed.

**Step 5:** Create pages based on your requirements and link them.

**Step 6:** Validate the HTML and CSS code.

**Step 7:** Publish the website using the given URL.

## DESIGN TOOL:
Figma

## TECHNOLOGIES USED:
- HTML
- CSS
- JavaScript

## CODE:

### 1. HTML Code (index.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Event Registration</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <h1>Event Registration</h1>
        <nav>
            <a href="#home">Home</a>
            <a href="#events">Events</a>
            <a href="#register">Register</a>
        </nav>
    </header>

    <section id="home" class="hero">
        <h2>Welcome to Our Events</h2>
        <p>Join exciting events and showcase your talents!</p>
        <a href="#events" class="btn">Explore Events</a>
    </section>

    <section id="events">
        <h2>Available Events</h2>

        <div class="event-container">
            <div class="event-card">
                <h3>Web Development Workshop</h3>
                <p>Date: 15 January 2027</p>
                <p>Time: 10:00 AM</p>
                <p>Venue: Seminar Hall</p>
            </div>

            <div class="event-card">
                <h3>Technical Quiz</h3>
                <p>Date: 20 January 2027</p>
                <p>Time: 11:00 AM</p>
                <p>Venue: Computer Lab</p>
            </div>

            <div class="event-card">
                <h3>Dance Competition</h3>
                <p>Date: 25 January 2027</p>
                <p>Time: 2:00 PM</p>
                <p>Venue: Auditorium</p>
            </div>
        </div>
    </section>

    <section id="register">
        <h2>Event Registration Form</h2>

        <form id="registrationForm">
            <input type="text" id="name"
            placeholder="Enter Your Name" required>

            <input type="email" id="email"
            placeholder="Enter Your Email" required>

            <input type="tel" id="phone"
            placeholder="Enter Phone Number" required>

            <select id="event" required>
                <option value="">Select an Event</option>
                <option>Web Development Workshop</option>
                <option>Technical Quiz</option>
                <option>Dance Competition</option>
            </select>

            <button type="submit">Register Now</button>
        </form>

        <p id="message"></p>
    </section>

    <footer>
        <p>&copy; 2027 Event Registration. All Rights Reserved.</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
```

### 2. CSS Code (style.css)

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #f4f6f9;
    color: #333;
}

header {
    background-color: #24243e;
    color: white;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

header h1 {
    font-size: 25px;
}

nav a {
    color: white;
    text-decoration: none;
    margin: 0 12px;
    font-size: 16px;
}

nav a:hover {
    color: #ffcc70;
}

.hero {
    background: linear-gradient(135deg, #302b63, #24243e);
    color: white;
    text-align: center;
    padding: 90px 20px;
}

.hero h2 {
    font-size: 38px;
    margin-bottom: 15px;
}

.hero p {
    font-size: 18px;
    margin-bottom: 25px;
}

.btn {
    background-color: #ffcc70;
    color: #24243e;
    padding: 12px 25px;
    text-decoration: none;
    border-radius: 5px;
    font-weight: bold;
}

section {
    padding: 50px 20px;
    text-align: center;
}

section h2 {
    margin-bottom: 30px;
    color: #24243e;
}

.event-container {
    display: flex;
    justify-content: center;
    gap: 25px;
    flex-wrap: wrap;
}

.event-card {
    background-color: white;
    width: 280px;
    padding: 25px;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.event-card h3 {
    color: #302b63;
    margin-bottom: 15px;
}

.event-card p {
    margin: 10px 0;
}

form {
    max-width: 450px;
    margin: auto;
    display: flex;
    flex-direction: column;
    gap: 15px;
}

input, select {
    padding: 13px;
    border: 1px solid #ccc;
    border-radius: 5px;
    font-size: 15px;
}

button {
    background-color: #302b63;
    color: white;
    padding: 14px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
}

button:hover {
    background-color: #484080;
}

#message {
    margin-top: 20px;
    color: green;
    font-weight: bold;
}

footer {
    background-color: #24243e;
    color: white;
    text-align: center;
    padding: 20px;
}

@media (max-width: 600px) {
    header {
        flex-direction: column;
        gap: 15px;
    }

    nav a {
        margin: 0 6px;
    }

    .hero h2 {
        font-size: 28px;
    }
}
```

### 3. JavaScript Code (script.js)

```javascript
document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let selectedEvent = document.getElementById("event").value;

    let message = "Registration Successful! Thank you, " + name +
                  ". You have registered for " + selectedEvent + ".";

    document.getElementById("message").innerHTML = message;

    document.getElementById("registrationForm").reset();
});
```

## OUTPUT:
<img width="1920" height="1080" alt="output1-1" src="https://github.com/user-attachments/assets/20548a06-ad4f-419a-8e4a-993c38cd6514" />
<img width="1920" height="1080" alt="output2-1" src="https://github.com/user-attachments/assets/f46e923b-18e3-47f7-8c02-e8e64848ae11" />

## RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.
