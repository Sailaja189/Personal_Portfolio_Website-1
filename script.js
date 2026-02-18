document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
    let mobile = document.getElementById("mobile").value;
    if (mobile.length !== 10 || isNaN(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }
    document.getElementById("successMessage").innerText =
        "Thank you! Your message has been sent successfully.";
    document.getElementById("contactForm").reset();
});
