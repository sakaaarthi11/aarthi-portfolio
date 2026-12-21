
document.addEventListener("DOMContentLoaded", function () {

    const roles = [
        "Python Developer",
        "Data Analytics",
        "Software Development",
        "Machine Learning",
        "IT Support"
    ];

    const typingElement = document.getElementById("typing-text");

    if (!typingElement) return;

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingElement.textContent =
            currentRole.substring(0, characterIndex);

        let speed = deleting ? 50 : 100;

        if (!deleting && characterIndex === currentRole.length) {

            speed = 1500;
            deleting = true;

        } else if (deleting && characterIndex === 0) {

            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 500;

        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();

});
