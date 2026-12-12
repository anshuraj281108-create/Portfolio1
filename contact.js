const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");
const fields = ["name", "email", "message"];

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;
  for (let i = 0; i < fields.length; i++) {
    const input = document.getElementById(fields[i]);
    if (input.value.trim() === "") {
      input.classList.add("error");
      valid = false;
    } else {
      input.classList.remove("error");
    }
  }
  const email = document.getElementById("email");
  const emailOk = /^\S+@\S+\.\S+$/.test(email.value);
  if (valid && !emailOk) {
    email.classList.add("error");
    valid = false;
  }
  msg.textContent = valid ? "Thanks! Your message is ready to send ✅" : "Please fill all fields correctly ❌";
  if (valid) form.reset();
});

const socials = [{ name: "GitHub", url: "https://github.com/anshuraj281108-create" }];
const box = document.getElementById("social");
for (let i = 0; i < socials.length; i++) {
  const a = document.createElement("a");
  a.textContent = socials[i].name;
  a.href = socials[i].url;
  a.target = "_blank";
  box.appendChild(a);
}