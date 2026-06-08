function submitPWRequest(event) {
    event.preventDefault();

    const btn = event.target.querySelector('button[type="submit"]');

    btn.disabled = true;
    btn.textContent = "Mengirim...";
    btn.style.background = "#6b7280";

    setTimeout(() => {
        window.location.href = "reqIT.html";
    }, 850);
}
