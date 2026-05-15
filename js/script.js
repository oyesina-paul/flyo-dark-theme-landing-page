const emailInput = document.querySelector("input")
const errorMessage = document.querySelector(".error");
const submit = document.querySelector(".form-btn")

submit.addEventListener("click", e => {
    e.preventDefault()
    const emailValue = emailInput.value.trim()
     if (emailValue === "") {
        errorMessage.style.display = "block"
        emailInput.classList.add("error-border")
    } else if (!isEmailValid(emailValue)) {
        errorMessage.style.display = "block"
        emailInput.classList.add("error-border")
    } else {
        errorMessage.style.display = "hidden"
        emailInput.classList.remove("error-border")
    }
})

function isEmailValid(emailValue) {
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
    return emailPattern.test(emailValue)
}

emailInput.addEventListener("input", e => {
    errorMessage.style.display = "none"
    emailInput.classList.remove("error-border")
})
