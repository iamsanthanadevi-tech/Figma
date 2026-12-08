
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
