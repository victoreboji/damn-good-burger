export function connectReservationDemo() {
  const form = document.querySelector("#reservation-demo");
  const feedback = document.querySelector("#reservation-feedback");
  const submit = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const guests = Number(new FormData(form).get("guest-count"));
    if (!Number.isSafeInteger(guests) || guests < 1) {
      feedback.textContent = "Enter a positive whole number of guests.";
      return;
    }

    form.reset();
    feedback.textContent = `Demo complete for ${guests} ${guests === 1 ? "guest" : "guests"}. No reservation was sent.`;
  });

  submit.disabled = false;
}
