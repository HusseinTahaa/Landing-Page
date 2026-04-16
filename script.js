// Run script once DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // --- FAQ ACCORDION LOGIC ---
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const questionBtn = item.querySelector(".faq-question");
        
        questionBtn.addEventListener("click", () => {
            // Check if current item is already active
            const isActive = item.classList.contains("active");

            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove("active");
                const icon = faq.querySelector(".faq-icon");
                icon.textContent = "+"; 
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add("active");
                const icon = item.querySelector(".faq-icon");
                icon.textContent = "-"; // or we could rely purely on CSS rotation, but text update is good too
            }
        });
    });

    // --- FORM HANDLING LOGIC ---
    const form = document.getElementById("registrationForm");
    const formStatus = document.getElementById("formStatus");
    const submitBtn = document.getElementById("submitBtn");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Simple validation example
            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("email").value.trim();
            const experience = document.getElementById("experience").value;
            const password = document.getElementById("password").value;

            // Basic check
            if (!fullName || !email || !experience || password.length < 8) {
                showStatus("Please fill out all fields correctly.", "error");
                return;
            }

            // Simulate form submission process (e.g. API call)
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = "Processing...";
            submitBtn.disabled = true;

            setTimeout(() => {
                // On Success
                showStatus("Registration Successful! Welcome to NexusAI.", "success");
                form.reset(); // clear the form
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }, 1500); // 1.5 second simulated delay
        });
    }

    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = "form-status"; // reset classes
        if (type === "error") {
            formStatus.classList.add("status-error");
        } else if (type === "success") {
            formStatus.classList.add("status-success");
        }

        // clear status after 5 seconds
        setTimeout(() => {
            formStatus.textContent = "";
        }, 5000);
    }

    // --- SMOOTH SCROLLING FOR NAVBAR LINKS ---
    // (Optional, mostly handled by CSS scroll-behavior: smooth, but this ensures offset for fixed navbar)
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            const targetId = this.getAttribute("href");
            if (targetId === "#") return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                // Get header height for offset
                const headerOffset = document.querySelector('header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
