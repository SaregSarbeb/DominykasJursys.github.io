document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const resetBtn = document.getElementById("resetBtn");
  const resultDiv = document.getElementById("formResult");

  const vardas = document.getElementById("vardas");
  const pavarde = document.getElementById("pavarde");
  const elPastas = document.getElementById("elPastas");
  const telefonas = document.getElementById("telefonas");
  const adresas = document.getElementById("adresas");
  const q1 = document.getElementById("klausimas1");
  const q2 = document.getElementById("klausimas2");
  const q3 = document.getElementById("klausimas3");

  function setError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    errorEl.textContent = message;
    if (message) {
      input.classList.add("input-error");
      return false;
    } else {
      input.classList.remove("input-error");
      return true;
    }
  }

  function validateName(input, errorId, fieldName) {
    const val = input.value.trim();
    const lettersOnly = /^[A-Za-zÀ-ž\s-]+$/;
    if (val === "") {
      return setError(input, errorId, `${fieldName} negali būti tuščias.`);
    }
    if (!lettersOnly.test(val)) {
      return setError(input, errorId, `${fieldName} gali sudaryti tik raidės.`);
    }
    return setError(input, errorId, "");
  }

  function validateEmail() {
    const val = elPastas.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (val === "") {
      return setError(elPastas, "elPastasError", "El. paštas negali būti tuščias.");
    }
    if (!emailPattern.test(val)) {
      return setError(elPastas, "elPastasError", "Įveskite teisingą el. pašto adresą.");
    }
    return setError(elPastas, "elPastasError", "");
  }

  function validateAddress() {
    if (adresas.value.trim() === "") {
      return setError(adresas, "adresasError", "Adresas negali būti tuščias.");
    }
    return setError(adresas, "adresasError", "");
  }

  function validateRating(input, errorId) {
    const num = Number(input.value);
    if (isNaN(num) || num < 1 || num > 10) {
      return setError(input, errorId, "Vertė turi būti nuo 1 iki 10.");
    }
    return setError(input, errorId, "");
  }

  function formatPhone() {
    let digits = telefonas.value.replace(/\D/g, "");

    if (digits.startsWith("86")) {
      digits = "370" + digits.slice(1);
    } else if (digits.startsWith("6")) {
      digits = "370" + digits;
    }

    digits = digits.slice(0, 11);

    let formatted = "";
    if (digits.length > 0) {
      formatted = "+" + digits.slice(0, 3);
    }
    if (digits.length > 3) {
      formatted += " " + digits.slice(3, 6);
    }
    if (digits.length > 6) {
      formatted += " " + digits.slice(6, 11);
    }

    telefonas.value = formatted;

    const phonePattern = /^\+370 6\d{2} \d{5}$/;
    if (!phonePattern.test(formatted)) {
      return setError(telefonas, "telefonasError", "Formatas: +370 6xx xxxxx");
    }
    return setError(telefonas, "telefonasError", "");
  }

  function checkFormValidity() {
    const isVardasValid = /^[A-Za-zÀ-ž\s-]+$/.test(vardas.value.trim());
    const isPavardeValid = /^[A-Za-zÀ-ž\s-]+$/.test(pavarde.value.trim());
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(elPastas.value.trim());
    const isAdresasValid = adresas.value.trim() !== "";
    const isPhoneValid = /^\+370 6\d{2} \d{5}$/.test(telefonas.value);
    const isQValid = [q1, q2, q3].every(q => Number(q.value) >= 1 && Number(q.value) <= 10);

    submitBtn.disabled = !(isVardasValid && isPavardeValid && isEmailValid && isAdresasValid && isPhoneValid && isQValid);
  }
  vardas.addEventListener("input", () => { validateName(vardas, "vardasError", "Vardas"); checkFormValidity(); });
  pavarde.addEventListener("input", () => { validateName(pavarde, "pavardeError", "Pavardė"); checkFormValidity(); });
  elPastas.addEventListener("input", () => { validateEmail(); checkFormValidity(); });
  adresas.addEventListener("input", () => { validateAddress(); checkFormValidity(); });
  telefonas.addEventListener("input", () => { formatPhone(); checkFormValidity(); });
  [q1, q2, q3].forEach((q, idx) => {
    q.addEventListener("input", () => { validateRating(q, `klausimas${idx + 1}Error`); checkFormValidity(); });
  });

  resetBtn.addEventListener("click", function () {
    form.reset();
    document.getElementById("val1").textContent = "5";
    document.getElementById("val2").textContent = "5";
    document.getElementById("val3").textContent = "5";

    resultDiv.innerHTML = "";

    document.querySelectorAll(".error-text").forEach(el => el.textContent = "");
    document.querySelectorAll(".input-error").forEach(el => el.classList.remove("input-error"));
    submitBtn.disabled = true;
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const val1 = Number(q1.value);
    const val2 = Number(q2.value);
    const val3 = Number(q3.value);

    const formData = {
      vardas: vardas.value.trim(),
      pavarde: pavarde.value.trim(),
      elPastas: elPastas.value.trim(),
      telefonas: telefonas.value,
      adresas: adresas.value.trim(),
      klausimas1: val1,
      klausimas2: val2,
      klausimas3: val3
    };

    console.log(formData);

    const vidurkis = ((val1 + val2 + val3) / 3).toFixed(2);

    resultDiv.innerHTML = `
      <div class="result-box">
        <p class="mb-1"><strong>Vardas:</strong> ${formData.vardas}</p>
        <p class="mb-1"><strong>Pavardė:</strong> ${formData.pavarde}</p>
        <p class="mb-1"><strong>El. paštas:</strong> <a href="mailto:${formData.elPastas}">${formData.elPastas}</a></p>
        <p class="mb-1"><strong>Tel. Numeris:</strong> ${formData.telefonas}</p>
        <p class="mb-1"><strong>Adresas:</strong> ${formData.adresas}</p>
        <p class="mb-2"><strong>Įvertinimai:</strong> ${formData.klausimas1}, ${formData.klausimas2}, ${formData.klausimas3}</p>
        <hr style="border-color: #2d3748;">
        <p class="mb-0"><strong>${formData.vardas} ${formData.pavarde}: ${vidurkis}</strong></p>
      </div>
    `;
  });
});