document.addEventListener("DOMContentLoaded", function () {

    const reveals = document.querySelectorAll(".reveal");

    function revealSection() {

        reveals.forEach(function (item) {

            const top = item.getBoundingClientRect().top;
            const screenHeight = window.innerHeight;

            if (top < screenHeight - 100) {
                item.classList.add("active");
            }

        });

    }

    revealSection(); 

    window.addEventListener("scroll", revealSection);

});