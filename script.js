let isError = false;

function login(event) {
    event.preventDefault();

    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const errorText = document.getElementById("error-text");
    const button = document.getElementById("loginBtn");

    const correctUser = "pkl";
    const correctPass = "1234";

    if (isError) {
        username.value = "";
        password.value = "";
        errorText.style.display = "none";
        button.textContent = "Masuk";
        isError = false;
        username.focus();
        return;
    }

    if (username.value === "" || password.value === "") {
        errorText.style.display = "block";
        errorText.textContent = "Username dan password wajib diisi";
        return;
    }

    if (
        username.value === correctUser &&
        password.value === correctPass
    ) {
        window.location.href = "success.html";
        return;
    }

    errorText.style.display = "block";
    errorText.textContent =
        "Tidak dapat terhubung. Limit penggunaan WiFi tercapai";

    button.textContent = "Ulangi";
    isError = true;
}