
/* Isi username terakhir yang berhasil login; password tidak pernah disimpan. */
const usernameInput = document.getElementById("username");
const lastGuruUsername = localStorage.getItem("lentera_guru_last_username");
if (lastGuruUsername) usernameInput.value = lastGuruUsername;

/* Tombol lihat/tutup password */
const passwordInput = document.getElementById("password");
const togglePasswordButton = document.getElementById("togglePassword");
togglePasswordButton.addEventListener("click", function () {
  const show = passwordInput.type === "password";
  passwordInput.type = show ? "text" : "password";
  togglePasswordButton.textContent = show ? "🙈" : "👁";
  togglePasswordButton.setAttribute("aria-label", show ? "Tutup password" : "Lihat password");
  togglePasswordButton.setAttribute("aria-pressed", String(show));
});

const guruLoginForm =
  document.getElementById(
    "guruLoginForm"
  );

const loginMessage =
  document.getElementById(
    "loginMessage"
  );

const loginButton =
  document.getElementById(
    "loginButton"
  );


guruLoginForm.addEventListener(
  "submit",
  async function (event) {

    event.preventDefault();

    const username =
      document
        .getElementById("username")
        .value
        .trim();

    const password =
      document
        .getElementById("password")
        .value;

    if (!username || !password) {

      loginMessage.textContent =
        "Username dan password wajib diisi.";

      return;
    }


    loginButton.disabled = true;

    loginButton.textContent =
      "⏳ Memeriksa...";

    loginMessage.textContent =
      "";


    try {

      const response =
        await fetch(
          "/.netlify/functions/guru-login",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
              username,
              password
            })
          }
        );


      const result =
        await response.json();


      if (
        !response.ok ||
        !result.success
      ) {

        loginMessage.textContent =
          result.message ||
          "Login gagal.";

        loginButton.disabled =
          false;

        loginButton.textContent =
          "👨‍🏫 Masuk sebagai Guru";

        return;
      }


      // Simpan hanya username dari login yang berhasil (tanpa password).
      localStorage.setItem("lentera_guru_last_username", username);

      sessionStorage.setItem(
        "lentera_guru_session",
        JSON.stringify(
          result.guru
        )
      );


      window.location.href =
        "guru.html";

    }
    catch (error) {

      console.error(
        "GURU LOGIN ERROR:",
        error
      );

      loginMessage.textContent =
        "Tidak dapat terhubung ke server.";

      loginButton.disabled =
        false;

      loginButton.textContent =
        "👨‍🏫 Masuk sebagai Guru";

    }

  }
);
