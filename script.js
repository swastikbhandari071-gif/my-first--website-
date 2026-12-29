
// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");

menuBtn.addEventListener("click", function() {

    navigation.classList.toggle("show");

});


// CONTACT FORM

const contactForm =
    document.getElementById("contactForm");

const formResult =
    document.getElementById("formResult");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    formResult.textContent =
        "Thank you, " + name + "! Your form was completed.";

    formResult.style.color = "#00f5a0";

    contactForm.reset();

});
