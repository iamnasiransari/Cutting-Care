document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("appointmentForm");
  const modal = document.getElementById("successModal");
  const closeBtn = document.querySelector(".close");
  const confirmationMsg = document.getElementById("confirmationMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const appointment = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      service: document.getElementById("service").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      notes: document.getElementById("notes").value,
    };

    const appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    appointments.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(appointments));

    confirmationMsg.textContent = `Thank you, ${appointment.name}! Your appointment for ${appointment.service} is confirmed on ${appointment.date} at ${appointment.time}.`;
    modal.style.display = "block";
    form.reset();
  });

  closeBtn.addEventListener("click", () => (modal.style.display = "none"));
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
});
