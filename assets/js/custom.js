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

document.addEventListener("DOMContentLoaded", function () {
  const skillsSection = document.getElementById("skills-progress");

  if (skillsSection) {
    const STORAGE_KEY = "cv_skills_progress_data";

    const defaultSkillsData = [
      { id: 1, title: "HTML5 ir Semantika", status: "Atlikta", xp: 30 },
      { id: 2, title: "CSS3 ir Animacijos", status: "Atlikta", xp: 40 },
      { id: 3, title: "JavaScript ES6+ pagrindai", status: "Mokomasi", xp: 60 },
      { id: 4, title: "DOM manipuliavimas", status: "Mokomasi", xp: 50 },
      { id: 5, title: "Python dirbtiniam intelektui", status: "Planuojama", xp: 80 },
      { id: 6, title: "React.js komponentai", status: "Planuojama", xp: 70 },
      { id: 7, title: "Git ir GitHub darbas", status: "Planuojama", xp: 30 }
    ];

    function loadSkillsFromStorage() {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
      return defaultSkillsData;
    }

    function saveSkillsToStorage(data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    let skillsData = loadSkillsFromStorage();

    const colPlanuojama = document.getElementById("col-planuojama");
    const colMokomasi = document.getElementById("col-mokomasi");
    const colAtlikta = document.getElementById("col-atlikta");

    const userAvatar = document.getElementById("user-avatar");
    const userLevelEl = document.getElementById("user-level");
    const userRankEl = document.getElementById("user-rank");
    const totalXpEl = document.getElementById("total-xp");
    const xpProgressBar = document.getElementById("xp-progress-bar");
    const nextLevelHint = document.getElementById("next-level-hint");

    const statTotalEl = document.getElementById("stat-total-skills");
    const statCompletedEl = document.getElementById("stat-completed-skills");
    const statPercentEl = document.getElementById("stat-completion-percent");

    const achExplorer = document.getElementById("ach-explorer");
    const achMaster = document.getElementById("ach-master");
    const achExpert = document.getElementById("ach-expert");

    function renderSkillCards() {
      colPlanuojama.innerHTML = "";
      colMokomasi.innerHTML = "";
      colAtlikta.innerHTML = "";

      skillsData.forEach(skill => {
        const card = document.createElement("div");
        card.className = "skill-card";

        card.innerHTML = `
          <div class="skill-card-top">
            <span class="skill-title">${skill.title}</span>
            <span class="skill-xp">+${skill.xp} XP</span>
          </div>
          <select class="skill-status-select" aria-label="Keisti būseną">
            <option value="Planuojama" ${skill.status === "Planuojama" ? "selected" : ""}>Planuojama</option>
            <option value="Mokomasi" ${skill.status === "Mokomasi" ? "selected" : ""}>Mokomasi</option>
            <option value="Atlikta" ${skill.status === "Atlikta" ? "selected" : ""}>Atlikta</option>
          </select>
        `;

        const selectEl = card.querySelector(".skill-status-select");
        selectEl.addEventListener("change", function (e) {
          skill.status = e.target.value;
          saveSkillsToStorage(skillsData);
          updateModule();
        });

        if (skill.status === "Planuojama") {
          colPlanuojama.appendChild(card);
        } else if (skill.status === "Mokomasi") {
          colMokomasi.appendChild(card);
        } else if (skill.status === "Atlikta") {
          colAtlikta.appendChild(card);
        }
      });
    }

    function updateAvatarByLevel(level) {
      if (level === 1) {
        userAvatar.src = "assets/img/lvl1.svg";
      } else if (level === 2) {
        userAvatar.src = "assets/img/lvl2.svg";
      } else if (level === 3) {
        userAvatar.src = "assets/img/lvl3.svg";
      } else {
        userAvatar.src = "assets/img/lvl4.svg";
      }
    }

    function setAchievementState(cardEl, isUnlocked) {
      const statusBadge = cardEl.querySelector(".achievement-status");
      if (isUnlocked) {
        cardEl.classList.remove("locked");
        cardEl.classList.add("unlocked");
        statusBadge.textContent = "Atrakinta";
      } else {
        cardEl.classList.remove("unlocked");
        cardEl.classList.add("locked");
        statusBadge.textContent = "Neatrakinta";
      }
    }

    function updateAchievements(completedCount, level) {
      setAchievementState(achExplorer, completedCount >= 1);
      setAchievementState(achMaster, completedCount >= 4);
      setAchievementState(achExpert, level >= 4);
    }

    function updateProgressAndStats() {
      const completedSkills = skillsData.filter(skill => skill.status === "Atlikta");
      const totalXP = completedSkills.reduce((sum, skill) => sum + skill.xp, 0);

      let level = 1;
      let rank = "Pradedantysis";
      let progressPercent = 0;
      let hintText = "";

      if (totalXP < 50) {
        level = 1;
        rank = "Pradedantysis";
        progressPercent = (totalXP / 50) * 100;
        hintText = `Iki 2 lygio liko ${50 - totalXP} XP`;
      } else if (totalXP < 150) {
        level = 2;
        rank = "Praktikantas";
        progressPercent = ((totalXP - 50) / 100) * 100;
        hintText = `Iki 3 lygio liko ${150 - totalXP} XP`;
      } else if (totalXP < 300) {
        level = 3;
        rank = "Specialistas";
        progressPercent = ((totalXP - 150) / 150) * 100;
        hintText = `Iki 4 lygio liko ${300 - totalXP} XP`;
      } else {
        level = 4;
        rank = "Profesionalas";
        progressPercent = 100;
        hintText = "Pasiektas maksimalus lygis!";
      }

      userLevelEl.textContent = level;
      userRankEl.textContent = rank;
      totalXpEl.textContent = totalXP;
      xpProgressBar.style.width = `${progressPercent}%`;
      xpProgressBar.setAttribute("aria-valuenow", Math.round(progressPercent));
      nextLevelHint.textContent = hintText;

      const totalCount = skillsData.length;
      const completedCount = completedSkills.length;
      const completionRate = Math.round((completedCount / totalCount) * 100);

      statTotalEl.textContent = totalCount;
      statCompletedEl.textContent = completedCount;
      statPercentEl.textContent = `${completionRate}%`;

      updateAvatarByLevel(level);
      updateAchievements(completedCount, level);
    }

    function updateModule() {
      renderSkillCards();
      updateProgressAndStats();
    }

    updateModule();
  }
});