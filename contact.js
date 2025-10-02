document.addEventListener('DOMContentLoaded', function(){
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function(){
            // Get parent .faqItem;
            const faqItem = this.closest('.faq-item');

            // toggle 'active' class
            faqItem.classList.toggle('active');

            // get answer;
            const faqAnswer = this.nextElementSibling;

            // adjust max-height
            if(faqItem.classList.contains('active')){
                faqAnswer.style.maxHeight = null;
            } else{
                faqAnswer.style.maxHeight = '0';
            }
        });
    });
});



document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", async function (e) {
        e.preventDefault(); 

        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: formData,
                headers: { Accept: "application/json" }
            });

            if (response.ok) {
                // custom success message
                alert("Thank you for reaching Masion d'Or!");
                // Clear all input fields
                form.reset();
            } else {
                alert("Oops! Something went wrong. Please try again.");
            }
        } catch (error) {
            alert("Network error. Please check your connection.");
        }
    });
});



