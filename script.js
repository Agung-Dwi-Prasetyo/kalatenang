document.addEventListener("DOMContentLoaded", () => {
  // --- STATE & STORAGE ---
  const STORAGE_NAME_KEY = "kalaTenang_nickname";
  const STORAGE_JOURNAL_KEY = "kalaTenang_journals";

  let userName = localStorage.getItem(STORAGE_NAME_KEY) || "Teman";
  let currentMood = null;
  let currentTheme = "overthinking";

  // --- HELPER FUNCTIONS ---
  function updateUserNameDisplay() {
    document.querySelectorAll(".user-name").forEach((el) => {
      el.textContent = userName;
    });
    if (currentMood) {
      renderValidation(currentMood);
    }
    updateButterflyQuote(false);
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  function switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
  }

  // --- NAVIGATION ---
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // --- NICKNAME HANDLER ---
  const nicknameInput = document.getElementById("nicknameInput");
  if (userName !== "Teman") {
    nicknameInput.value = userName;
  }

  document.getElementById("saveNameBtn").addEventListener("click", () => {
    const raw = nicknameInput.value.trim();
    userName = raw ? raw : "Teman";
    if (raw) {
      localStorage.setItem(STORAGE_NAME_KEY, userName);
      showToast(`Halo ${userName}, ruang amanmu siap.`);
    } else {
      localStorage.removeItem(STORAGE_NAME_KEY);
      showToast("Mode anonim aktif (disapa sebagai Teman).");
    }
    updateUserNameDisplay();
  });

  document.getElementById("resetNameBtn").addEventListener("click", () => {
    nicknameInput.value = "";
    userName = "Teman";
    localStorage.removeItem(STORAGE_NAME_KEY);
    updateUserNameDisplay();
    showToast("Kembali ke mode anonim.");
  });

  // --- TAB 1: EMOTION VALIDATION DATA ---
  const moodData = {
    overthinking: {
      title: (name) => `Wajar kalau kepalamu terasa penuh sekarang, ${name}.`,
      message: (name) =>
        `Pikiran yang terus berputar memang melelahkan, ${name}. Meredakan overthinking itu berfase dan butuh waktu—kamu tidak harus langsung menemukan semua jawabannya detik ini juga. Mari kita pindahkan isi kepalamu perlahan agar terasa lebih ringan.`,
      actions: [
        { label: "Urai lewat Guided Journaling", tab: "jurnal", theme: "overthinking" },
        { label: "Tenangkan Napas 4-7-8", tab: "napas" }
      ]
    },
    cemas: {
      title: (name) => `Kamu aman di sini, ${name}. Tarik napas pelan dulu.`,
      message: (name) =>
        `Rasa cemas sering kali membuat tubuh kita tegang seolah sedang dalam bahaya, padahal saat ini kamu sedang berada di ruang yang aman, ${name}. Tidak apa-apa merasa gelisah; mari bantu tubuhmu kembali tenang selangkah demi selangkah.`,
      actions: [
        { label: "Mulai Latihan Pernapasan", tab: "napas" },
        { label: "Coba Butterfly Hug", tab: "butterfly" }
      ]
    },
    lelah: {
      title: (name) => `Kelelahanmu itu nyata dan valid, ${name}.`,
      message: (name) =>
        `Setelah menghadapi banyak tuntutan dan aktivitas yang menguras energi, wajar sekali jika kamu merasa kehabisan tenaga, ${name}. Kamu berhak beristirahat sejenak tanpa perlu merasa bersalah karena belum produktif.`,
      actions: [
        { label: "Peluk Diri dengan Butterfly Hug", tab: "butterfly" },
        { label: "Atur Napas Sejenak", tab: "napas" }
      ]
    },
    ragu: {
      title: (name) => `Kamu jauh lebih mampu daripada yang dipikirkan ketakutanmu, ${name}.`,
      message: (name) =>
        `Merasa belum cukup baik atau membandingkan diri dengan orang lain sering membuat kita lupa pada proses yang sudah kita lewati, ${name}. Kekurangan kecil hari ini tidak menghapus nilai dirimu secara keseluruhan.`,
      actions: [
        { label: "Tulis Refleksi Self-Esteem", tab: "jurnal", theme: "selfesteem" },
        { label: "Dengarkan Afirmasi Butterfly Hug", tab: "butterfly" }
      ]
    },
    pendam: {
      title: (name) => `Tidak apa-apa jika kamu belum siap bercerita ke orang lain, ${name}.`,
      message: (name) =>
        `Memendam perasaan sendiri memang berat, apalagi saat takut dihakimi atau khawatir malah menangis di depan orang lain, ${name}. Di sini tidak ada yang menilai ceritamu—kamu bebas meluapkannya dengan aman.`,
      actions: [
        { label: "Luapkan di Jurnal Anonim", tab: "jurnal", theme: "pendam" },
        { label: "Tenangkan Diri dengan Butterfly Hug", tab: "butterfly" }
      ]
    },
    sedih: {
      title: (name) => `Tidak apa-apa untuk merasa sedih hari ini, ${name}.`,
      message: (name) =>
        `Kamu tidak perlu memaksakan diri untuk selalu tersenyum saat hatimu sedang berat, ${name}. Izinkan dirimu merasakan emosi itu dengan lembut—badai ini akan berlalu secara bertahap.`,
      actions: [
        { label: "Peluk Diri Lewat Butterfly Hug", tab: "butterfly" },
        { label: "Tulis Apa yang Dirasakan", tab: "jurnal", theme: "pendam" }
      ]
    }
  };

  function renderValidation(moodKey) {
    currentMood = moodKey;
    const item = moodData[moodKey];
    if (!item) return;

    document.querySelectorAll(".mood-btn").forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.mood === moodKey);
    });

    const box = document.getElementById("validationBox");
    document.getElementById("valTitle").textContent = item.title(userName);
    document.getElementById("valMessage").textContent = item.message(userName);

    const actionsContainer = document.getElementById("valActions");
    actionsContainer.innerHTML = "";
    item.actions.forEach((act) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-primary btn-sm";
      btn.textContent = act.label;
      btn.addEventListener("click", () => {
        if (act.theme) {
          setJournalTheme(act.theme);
        }
        switchTab(act.tab);
      });
      actionsContainer.appendChild(btn);
    });

    box.classList.remove("hidden");
  }

  document.querySelectorAll(".mood-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderValidation(btn.dataset.mood));
  });

  // --- TAB 2: GUIDED JOURNALING ---
  const journalThemes = {
    overthinking: {
      title: "Mengurai Overthinking",
      prompts: [
        "1. Apa satu hal yang paling memenuhi pikiranmu saat ini?",
        "2. Dari kekhawatiran tersebut, mana bagian yang benar-benar berada dalam kendalimu hari ini?",
        "3. Jika sahabat dekatmu mengalami hal yang sama, kalimat penenang apa yang akan kamu ucapkan kepadanya?"
      ]
    },
    selfesteem: {
      title: "Menguatkan Self-Esteem",
      prompts: [
        "1. Hal apa yang membuatmu merasa kurang percaya diri atau meragukan kemampuanmu akhir-akhir ini?",
        "2. Sebutkan minimal dua usaha atau pencapaian kecil yang berhasil kamu lewati meski terasa sulit:",
        "3. Tuliskan satu kalimat apresiasi untuk dirimu sendiri karena sudah bertahan sampai hari ini:"
      ]
    },
    pendam: {
      title: "Meluapkan Emosi Terpendam",
      prompts: [
        "1. Emosi apa yang selama ini kamu simpan sendiri dan sulit kamu ceritakan ke orang lain?",
        "2. Apa yang sebenarnya paling kamu butuhkan saat ini (istirahat, didengarkan, atau ketenangan)?",
        "3. Setelah menuliskannya di sini, beban apa yang ingin kamu lepaskan perlahan?"
      ]
    }
  };

  function setJournalTheme(themeKey) {
    currentTheme = themeKey;
    const data = journalThemes[themeKey];
    document.querySelectorAll(".theme-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.theme === themeKey);
    });
    document.getElementById("prompt1Label").textContent = data.prompts[0];
    document.getElementById("prompt2Label").textContent = data.prompts[1];
    document.getElementById("prompt3Label").textContent = data.prompts[2];
  }

  document.querySelectorAll(".theme-pill").forEach((pill) => {
    pill.addEventListener("click", () => setJournalTheme(pill.dataset.theme));
  });

  function loadJournals() {
    const list = document.getElementById("savedJournalsList");
    const entries = JSON.parse(localStorage.getItem(STORAGE_JOURNAL_KEY) || "[]");

    if (entries.length === 0) {
      list.innerHTML = `<p class="muted">Belum ada catatan tersimpan. Tulisanmu bersifat privat di perangkat ini.</p>`;
      return;
    }

    list.innerHTML = "";
    entries.forEach((entry, idx) => {
      const div = document.createElement("div");
      div.className = "journal-item";
      div.innerHTML = `
        <div class="journal-item-top">
          <span class="journal-item-theme">${entry.themeTitle} • ${entry.date}</span>
          <button type="button" class="delete-entry-btn" data-index="${idx}">Hapus</button>
        </div>
        ${entry.answers.map((ans) => `<p>${ans}</p>`).join("")}
      `;
      list.appendChild(div);
    });

    list.querySelectorAll(".delete-entry-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = Number(btn.dataset.index);
        entries.splice(index, 1);
        localStorage.setItem(STORAGE_JOURNAL_KEY, JSON.stringify(entries));
        loadJournals();
        showToast("Catatan dihapus.");
      });
    });
  }

  document.getElementById("saveJournalBtn").addEventListener("click", () => {
    const a1 = document.getElementById("journalInput1").value.trim();
    const a2 = document.getElementById("journalInput2").value.trim();
    const a3 = document.getElementById("journalInput3").value.trim();

    if (!a1 && !a2 && !a3) {
      showToast("Tuliskan minimal satu jawaban terlebih dahulu.");
      return;
    }

    const entries = JSON.parse(localStorage.getItem(STORAGE_JOURNAL_KEY) || "[]");
    const now = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    entries.unshift({
      themeTitle: journalThemes[currentTheme].title,
      date: now,
      answers: [a1, a2, a3].filter(Boolean)
    });

    localStorage.setItem(STORAGE_JOURNAL_KEY, JSON.stringify(entries));
    document.getElementById("journalForm").reset();
    loadJournals();
    showToast(`Tersimpan secara privat di perangkatmu, ${userName}.`);
  });

  document.getElementById("releaseJournalBtn").addEventListener("click", () => {
    const form = document.getElementById("journalForm");
    const hasText =
      document.getElementById("journalInput1").value.trim() ||
      document.getElementById("journalInput2").value.trim() ||
      document.getElementById("journalInput3").value.trim();

    if (!hasText) {
      showToast("Tulis apa yang ingin kamu lepaskan terlebih dahulu.");
      return;
    }

    form.classList.add("releasing");
    setTimeout(() => {
      form.reset();
      form.classList.remove("releasing");
      showToast(`Pikiranmu telah dilepaskan. Semoga terasa lebih lega, ${userName}.`);
    }, 650);
  });

  document.getElementById("clearAllJournalsBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_JOURNAL_KEY);
    loadJournals();
    showToast("Seluruh catatan lokal telah dibersihkan.");
  });

  // --- TAB 3: BREATHING EXERCISE ---
  let breathMode = "478";
  let breathInterval = null;
  let breathCycles = 0;

  const breathConfigs = {
    "478": [
      {
        phase: "Tarik Napas",
        seconds: 4,
        cls: "inhale",
        quote: (name) => `Tarik napas perlahan lewat hidung, ${name}... hirup ketenangan ke dalam tubuhmu.`
      },
      {
        phase: "Tahan",
        seconds: 7,
        cls: "hold",
        quote: (name) => `Tahan sejenak, ${name}... biarkan tubuhmu merasakan jeda tanpa terburu-buru.`
      },
      {
        phase: "Hembuskan",
        seconds: 8,
        cls: "exhale",
        quote: (name) => `Hembuskan perlahan lewat mulut, ${name}... lepaskan ketegangan di bahu dan kepalamu.`
      }
    ],
    box: [
      {
        phase: "Tarik Napas",
        seconds: 4,
        cls: "inhale",
        quote: (name) => `Tarik napas lembut selama 4 hitungan, ${name}...`
      },
      {
        phase: "Tahan",
        seconds: 4,
        cls: "hold",
        quote: (name) => `Tahan napas dengan rileks, ${name}... kamu memegang kendali.`
      },
      {
        phase: "Hembuskan",
        seconds: 4,
        cls: "exhale",
        quote: (name) => `Hembuskan napas perlahan, ${name}... biarkan pikiranmu melambat.`
      },
      {
        phase: "Jeda",
        seconds: 4,
        cls: "exhale",
        quote: (name) => `Istirahat sejenak sebelum tarikan napas berikutnya, ${name}...`
      }
    ]
  };

  document.querySelectorAll(".mode-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      stopBreathing();
      breathMode = pill.dataset.mode;
      document.querySelectorAll(".mode-pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.mode === breathMode);
      });
    });
  });

  function startBreathing() {
    stopBreathing();
    const steps = breathConfigs[breathMode];
    let stepIndex = 0;
    let remaining = steps[0].seconds;

    const circle = document.getElementById("breathCircle");
    const phaseEl = document.getElementById("breathPhase");
    const timerEl = document.getElementById("breathTimer");
    const quoteEl = document.getElementById("breathQuote");

    document.getElementById("startBreathBtn").disabled = true;
    document.getElementById("stopBreathBtn").disabled = false;

    function applyStep() {
      const current = steps[stepIndex];
      circle.className = `breath-circle ${current.cls}`;
      phaseEl.textContent = current.phase;
      timerEl.textContent = `${remaining} dtk`;
      quoteEl.textContent = current.quote(userName);
    }

    applyStep();

    breathInterval = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        stepIndex += 1;
        if (stepIndex >= steps.length) {
          stepIndex = 0;
          breathCycles += 1;
          document.getElementById("breathCycles").textContent = breathCycles;
        }
        remaining = steps[stepIndex].seconds;
        applyStep();
      } else {
        timerEl.textContent = `${remaining} dtk`;
      }
    }, 1000);
  }

  function stopBreathing() {
    if (breathInterval) {
      clearInterval(breathInterval);
      breathInterval = null;
    }
    const circle = document.getElementById("breathCircle");
    circle.className = "breath-circle";
    document.getElementById("breathPhase").textContent = "Siap";
    document.getElementById("breathTimer").textContent = "—";
    document.getElementById("breathQuote").innerHTML =
      `Tekan tombol mulai di bawah saat kamu sudah siap berlatih kembali, <span class="user-name">${userName}</span>.`;
    document.getElementById("startBreathBtn").disabled = false;
    document.getElementById("stopBreathBtn").disabled = true;
  }

  document.getElementById("startBreathBtn").addEventListener("click", startBreathing);
  document.getElementById("stopBreathBtn").addEventListener("click", stopBreathing);

  // --- TAB 4: BUTTERFLY HUG ---
  let butterflyInterval = null;
  let butterflyTempo = 2200;
  let tapCount = 0;
  let isLeftTurn = true;
  let quoteIndex = 0;

  const comfortingQuotes = [
    (name) => `"Tarik napas pelan, ${name}. Kamu sudah bertahan sejauh ini, dan kamu tidak harus menyelesaikan semuanya hari ini."`,
    (name) => `"Tidak apa-apa jika langkahmu hari ini terasa lambat, ${name}. Bertahan dan tetap bernapas pun sudah merupakan sebuah keberanian."`,
    (name) => `"Kamu tidak perlu menjadi sempurna untuk layak dicintai dan dihargai, ${name}. Dirimu yang sekarang sudah cukup berharga."`,
    (name) => `"Jika dunia di luar terasa terlalu bising, biarlah pelukan ini menjadi rumah yang tenang untukmu sejenak, ${name}."`,
    (name) => `"Kesalahan atau kegagalan kecil hari ini tidak menghapus semua hal baik yang pernah kamu perjuangkan, ${name}."`,
    (name) => `"Kamu boleh lelah, ${name}. Istirahatkan bahumu sebentar—tidak semua beban harus kamu pikul sendirian detik ini."`,
    (name) => `"Perasaan berat ini hanyalah tamu yang sedang singgah, ${name}, bukan sesuatu yang akan tinggal selamanya."`,
    (name) => `"Terima kasih sudah berjuang sampai titik ini, ${name}. Peluk dirimu dengan lembut; kamu aman sekarang."`
  ];

  function updateButterflyQuote(advance = true) {
    if (advance) {
      quoteIndex = (quoteIndex + 1) % comfortingQuotes.length;
    }
    document.getElementById("butterflyQuote").textContent = comfortingQuotes[quoteIndex](userName);
  }

  document.querySelectorAll(".tempo-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      butterflyTempo = Number(pill.dataset.tempo);
      document.querySelectorAll(".tempo-pill").forEach((p) => {
        p.classList.toggle("active", Number(p.dataset.tempo) === butterflyTempo);
      });
      if (butterflyInterval) {
        stopButterfly();
        startButterfly();
      }
    });
  });

  function triggerTap() {
    const leftPad = document.getElementById("tapLeft");
    const rightPad = document.getElementById("tapRight");

    leftPad.classList.toggle("active-tap", isLeftTurn);
    rightPad.classList.toggle("active-tap", !isLeftTurn);

    tapCount += 1;
    document.getElementById("tapCounter").textContent = `${tapCount} tepukan`;

    if (tapCount % 6 === 0) {
      updateButterflyQuote(true);
    }

    isLeftTurn = !isLeftTurn;
  }

  function startButterfly() {
    document.getElementById("toggleButterflyBtn").textContent = "Jeda Sesi Pelukan";
    triggerTap();
    butterflyInterval = setInterval(triggerTap, butterflyTempo);
  }

  function stopButterfly() {
    if (butterflyInterval) {
      clearInterval(butterflyInterval);
      butterflyInterval = null;
    }
    document.getElementById("tapLeft").classList.remove("active-tap");
    document.getElementById("tapRight").classList.remove("active-tap");
    document.getElementById("toggleButterflyBtn").textContent = "Mulai Sesi Pelukan";
  }

  document.getElementById("toggleButterflyBtn").addEventListener("click", () => {
    if (butterflyInterval) {
      stopButterfly();
    } else {
      startButterfly();
    }
  });

  document.getElementById("nextQuoteBtn").addEventListener("click", () => {
    updateButterflyQuote(true);
  });

  // --- INITIALIZE ---
  updateUserNameDisplay();
  setJournalTheme("overthinking");
  loadJournals();
});