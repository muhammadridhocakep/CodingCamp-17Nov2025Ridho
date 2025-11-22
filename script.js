welcomeMessage();

function welcomeMessage() {
    let userName = prompt("Please enter your name:");

    // jika kosong atau cancel → jadi "Guest"
    if (!userName || userName.trim() === "") {
        userName = "Guest";
    }

    // update teks di halaman
    document.getElementById("welcome-speech").innerHTML =
        "Welcome " + userName + "!";
}

function validateform() {
    // isi validasi nanti kalau perlu
}
