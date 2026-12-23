const bookingForm = document.getElementById("bookingForm");
const message = document.getElementById("message");

// Liban Bus WhatsApp number
const businessNumber = "254734206090";

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();
    const date = document.getElementById("date").value;
    const seats = document.getElementById("seats").value;

    // Validate destinations
    if (from.toLowerCase() === to.toLowerCase()) {
        message.textContent = "Please select different destinations.";
        message.style.color = "red";
        return;
    }

    // Validate travel date
    const selectedDate = new Date(date + "T00:00:00");

    if (selectedDate < new Date(new Date().toDateString())) {
        message.textContent = "Please select a valid travel date.";
        message.style.color = "red";
        return;
    }

    // Prepare WhatsApp booking message
    const bookingDetails =
        "NEW BUS TICKET BOOKING\n\n" +
        "Passenger Name: " + name + "\n" +
        "Phone Number: " + phone + "\n" +
        "Departure: " + from + "\n" +
        "Destination: " + to + "\n" +
        "Travel Date: " + date + "\n" +
        "Passengers: " + seats + "\n\n" +
        "I would like to book a bus ticket with Liban Bus.";

    const whatsappURL =
        "https://wa.me/" + businessNumber +
        "?text=" + encodeURIComponent(bookingDetails);

    message.textContent =
        "Your booking request is ready! Opening WhatsApp...";

    message.style.color = "#087b45";

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

});