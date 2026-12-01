
console.log("Welcome to The Maharaja Heritage Resort");

// Booking form demonstration

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const eventType = document.getElementById("event").value;
    const hall = document.getElementById("hall").value;
    const date = document.getElementById("date").value;

    const message =
        "Thank you, " + name +
        "! Your inquiry for " + eventType +
        " at " + hall +
        " on " + date +
        " has been received in this demo. " +
        "Our team will contact you at " + phone + ".";

    document.getElementById("formMessage").textContent = message;

    bookingForm.reset();

});
