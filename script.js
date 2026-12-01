
console.log("Welcome to The Maharaja Heritage Resort");

const scriptURL = "https://script.google.com/macros/s/AKfycbz1McTmxAE6WeewDhizZAuItW9sgy6ByX6dBtkJRT08hRfH7D_Hkv1V5x-tYdOj7F4/exec";

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const eventType = document.getElementById("event").value;
        const hall = document.getElementById("hall").value;
        const date = document.getElementById("date").value;
        const guests = document.getElementById("guests").value;

        const formData = new URLSearchParams();

        formData.append("name", name);
        formData.append("phone", phone);
        formData.append("event", eventType);
        formData.append("hall", hall);
        formData.append("date", date);
        formData.append("guests", guests);

        fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            body: formData
        })
        .then(function() {
            document.getElementById("formMessage").textContent =
                "Thank you, " + name +
                "! Your booking inquiry has been submitted.";

            bookingForm.reset();
        })
        .catch(function(error) {
            document.getElementById("formMessage").textContent =
                "Something went wrong. Please try again.";

            console.error("Booking error:", error);
        });
    });
}
