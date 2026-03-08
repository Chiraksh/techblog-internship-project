const form = document.querySelector(".contact-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMessage = document.getElementById("success-message");

function validateSingleField(input, message) {
    const formGroup = input.parentElement;
    const errorDisplay = formGroup.querySelector(".error-message");

    if (input.value.trim()==="") {
        formGroup.classList.add("error");
        errorDisplay.textContent = message;
        } else {
        formGroup.classList.remove("error");
        errorDisplay.textContent = "";
    }
}

form.addEventListener("submit", function (e){
    e.preventDefault();

    let isValid = true;

    validateField(nameInput, "Name is required.");
    validateField(emailInput, "Valid email is required.");
    validateField(messageInput, "Message cannot be empty.");

    function validateField(input, message) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector(".error-message");

        if (input.value.trim()==="") {
            formGroup.classList.add("error");
            formGroup.classList.remove("success");
            errorDisplay.textContent = message;
            isValid = false;
        } else {
            formGroup.classList.remove("error");
            formGroup.classList.add("success");
            errorDisplay.textContent = "";
        }
    }

    if (isValid) {

        console.log("Form Data Submitted:");
        console.log("Name:", nameInput.value);
        console.log("Email:", emailInput.value);
        console.log("Message:", messageInput.value);

        successMessage.textContent = "Message sent successfully!";
        successMessage.style.opacity = "1";

        form.reset();

        setTimeout(() => {
            successMessage.style.opacity = "0";
        }, 2000);
    }
});
nameInput.addEventListener("blur", ()=>{
    validateSingleField(nameInput, "Name is required.");
});
emailInput.addEventListener("blur", ()=> {
    validateSingleField(emailInput, "Valid email is required.");
});
messageInput.addEventListener("blur", ()=> {
    validateSingleField(messageInput, "Message cannot be empty.");
});