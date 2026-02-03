    // Form submission handling
        document.getElementById('complaintForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const category = document.getElementById('category').value;
            const subject = document.getElementById('subject').value;
            
            // Generate a reference number
            const refNumber = 'EC-' + Math.floor(100000 + Math.random() * 900000);
            
            // Show success message
            alert(`Thank you, ${name}! Your complaint about "${subject}" has been submitted successfully.\nYour reference number is: ${refNumber}\nYou will receive a confirmation email at ${email}.`);
            
            // Reset form
            this.reset();
        });

        // Scroll to complaint form
        document.getElementById('complaintBtn').addEventListener('click', function() {
            document.getElementById('complaintFormSection').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });

        // Login simulation
        document.getElementById('loginBtn').addEventListener('click', function() {
            const email = prompt('Enter your student email:');
            const password = prompt('Enter your password:');
            if (email && password) {
                alert('Login successful! Redirecting to your dashboard...');
            }
        });

        // Registration simulation
        document.getElementById('registerBtn').addEventListener('click', function() {
            alert('Redirecting to student registration page...');
        });

        // Status check simulation
        document.querySelector('.status-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const statuses = ['Received', 'Under Review', 'In Progress', 'Resolved'];
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
            alert(`Complaint status: ${randomStatus}\nEstimated resolution: 3-5 business days`);
        });
    