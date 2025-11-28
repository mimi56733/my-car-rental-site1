// Booking form submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const vehicle = document.getElementById('vehicleType').value;
    alert(Thank you, ${name}! Your booking for a ${vehicle} has been submitted. We'll contact you at ${email} soon.);
    // In a real site, send data to a server here.
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will respond shortly.');
    // In a real site, send data to a server here.
});