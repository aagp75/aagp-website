const contactForm = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const formStatus = document.getElementById("form-status");
const responseFrame = document.getElementById("contact-response");

let submissionPending = false;

// Handle form submission.
contactForm.addEventListener("submit", function () {

	submissionPending = true;

	submitBtn.disabled = true;
	submitBtn.value = "Sending...";

	formStatus.textContent = "Sending your message...";
	formStatus.className = "form-status-sending";

});

// Handle the response from Google Apps Script.
responseFrame.addEventListener("load", function () {

	if (!submissionPending) {
		return;
	}

	submissionPending = false;

	// Clear the form.
	contactForm.reset();

	// Display confirmation.
	formStatus.textContent =
		"Thank you! Your message has been submitted.  Someone will be in contact with you shortly";

	formStatus.className = "form-status-success";

	// Restore the submit button.
	submitBtn.disabled = false;
	submitBtn.value = "Submit";

});
