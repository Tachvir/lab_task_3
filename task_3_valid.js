document.addEventListener('donationForm', function () {
    const form = document.querySelector('form');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const amount = document.getElementById('amount').value.trim();
        const password = document.getElementById('password').value;
        const terms = document.getElementById('terms').checked;

        
        if (!name || !email || !phone || !donation || !password) {
            alert("All fields must be filled.");
            return;
        }

        
        const namePattern = /^[A-Za-z]{3,}$/;
        if (!namePattern.test(name)) {
            alert("First name must be at least 3 alphabetic characters.");
            return;
        }

        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        
        const phonePattern = /^\d{11}$/;
        if (!phonePattern.test(phone)) {
            alert("Phone number must be exactly 11 digits.");
            return;
        }

        
        if (isNaN(amount) || Number(amount) < 0) {
            alert("Donation amount must be a valid positive number.");
            return;
        }

        
        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
        if (!passwordPattern.test(password)) {
            alert("Password must contain at least one uppercase letter, one lowercase letter, and one digit.");
            return;
        }

        
        if (!terms) {
            alert("You must agree to the Terms & Conditions.");
            return;
        }

        
        alert("Thank you! Your donation was submitted successfully.");
        form.submit();
    });
});
