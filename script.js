// --- Contact Form ----
// -- This JavaScript is only connected to the Contact form. ------
const form = document.getElementById("contactForm");
const message = document.getElementById("message");
const charCount = document.getElementById("charCount");
const successPopup = document.getElementById("successPopup");
const closePopup = document.getElementById("closePopup"); 

// ====== Message box Character counter ====
message.addEventListener("input", function(){
    const currentLength = message.value.length;
    const maxLength = message.maxLength;
    charCount.textContent =
        `${currentLength} / ${maxLength} characters`;
});

//======= Form validation ======

form.addEventListener("submit", function (event) {
    event.preventDefault();
    
    if (!form.checkValidity()) {
        form.reportValidity();

        return;
    }
    openPopup();
});

function openPopup() {
    successPopup.style.display = "flex";
    successPopup.setAttribute("aria-hidden", "false");
    closePopup.focus();
}


function hidePopup() {
    successPopup.style.display = "none";
    successPopup.setAttribute("aria-hidden", "true");

    form.reset();

    charCount.textContent = "0 / 1200 characters";
    document.getElementById("full_name").focus();
}

// ==== close popup button =====

closePopup.addEventListener("click", function() {
    hidePopup();
});



document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        successPopup.style.display === "flex"
    ) {
        hidePopup();
    }
});

successPopup.addEventListener("click", function (event) {
    if (event.target === successPopup) {
        hidePopup();
    }
});
