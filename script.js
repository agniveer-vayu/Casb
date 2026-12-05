
const DEMO_EMAIL = "naveenjurel001@gmail.com";
const DEMO_PASSWORD = "Naveen@2007";

let captcha = "";

function generateCaptcha() {
  captcha = String(
    Math.floor(100000 + Math.random() * 900000)
  );

  const canvas = document.getElementById("captchaCanvas");
  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, 300, 0);
  gradient.addColorStop(0, "#eaff00");
  gradient.addColorStop(1, "#00e5d5");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 300, 75);

  ctx.font = "bold 48px Arial";
  ctx.fillStyle = "#000";
  ctx.fillText(captcha, 20, 55);

  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = "#222";
    ctx.beginPath();
    ctx.moveTo(Math.random() * 300, Math.random() * 75);
    ctx.lineTo(Math.random() * 300, Math.random() * 75);
    ctx.stroke();
  }
}

generateCaptcha();

document.getElementById("refreshCaptcha").onclick =
  generateCaptcha;

document.getElementById("togglePassword").onclick =
  function() {
    const field = document.getElementById("password");
    field.type =
      field.type === "password" ? "text" : "password";
  };

document.getElementById("loginForm").onsubmit =
  function(e) {
    e.preventDefault();

    const email =
      document.getElementById("email").value.trim();

    const password =
      document.getElementById("password").value;

    const enteredCaptcha =
      document.getElementById("captchaInput").value.trim();

    if (
      email === DEMO_EMAIL &&
      password === DEMO_PASSWORD &&
      enteredCaptcha === captcha
    ) {
      window.location.href = "second.html";
    } else {
      document.getElementById("message").textContent =
        "Invalid Login Details or CAPTCHA!";

      generateCaptcha();

      document.getElementById("captchaInput").value = "";
    }
  };
