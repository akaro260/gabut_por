// ===================== NAVBAR SCROLL =====================
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ===================== COUNTER ANIMASI =====================
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
  const update = () => {
    const target = +counter.dataset.target;
    const count = +counter.innerText;
    const speed = 200;
    const inc = target / speed;
    if (count < target) {
      counter.innerText = Math.ceil(count + inc);
      setTimeout(update, 10);
    } else {
      counter.innerText = target;
    }
  };
  update();
});

// ===================== FORM VALIDASI & AJAX =====================
const form = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");
const sendBtn = document.getElementById("sendBtn");

const namaInput = document.getElementById("nama");
const emailInput = document.getElementById("email");
const pesanInput = document.getElementById("pesan");
const namaCounter = document.getElementById("namaCounter");

const MIN_NAMA = 3;
const MAX_NAMA = 30;

// fungsi validasi email
function validEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// REAL-TIME VALIDASI NAMA
namaInput.addEventListener("input", function () {
  this.value = this.value.replace(/[^a-zA-Z\s]/g, "");
  const length = this.value.length;
  namaCounter.innerText = `${length} / ${MAX_NAMA} karakter`;

  if (length === 0) {
    this.classList.remove("is-valid", "is-invalid");
    namaCounter.className = "text-muted";
  } else if (length < MIN_NAMA) {
    this.classList.add("is-invalid");
    this.classList.remove("is-valid");
    namaCounter.className = "text-danger";
  } else {
    this.classList.add("is-valid");
    this.classList.remove("is-invalid");
    namaCounter.className = "text-success";
  }
});

// SUBMIT FORM PAKAI AJAX DENGAN ANIMASI PESAN
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = namaInput.value.trim();
  const email = emailInput.value.trim();
  const pesan = pesanInput.value.trim();

  [emailInput, pesanInput].forEach(el => el.classList.remove("is-valid", "is-invalid"));

  // VALIDASI
  if (!nama || nama.length < MIN_NAMA) {
    namaInput.classList.add("is-invalid");
    tampilPesan("❌ Nama minimal 3 karakter", "danger");
    return;
  }

  if (!email || !validEmail(email)) {
    emailInput.classList.add("is-invalid");
    tampilPesan("❌ Email tidak valid", "danger");
    return;
  } else {
    emailInput.classList.add("is-valid");
  }

  if (!pesan) {
    pesanInput.classList.add("is-invalid");
    tampilPesan("❌ Pesan tidak boleh kosong", "danger");
    return;
  } else {
    pesanInput.classList.add("is-valid");
  }

  // LOADING
  sendBtn.disabled = true;
  sendBtn.innerText = "Mengirim...";

  const formData = new FormData();
  formData.append("nama", nama);
  formData.append("email", email);
  formData.append("pesan", pesan);

  fetch("server.php", {
    method: "POST",
    body: formData
  })
  .then(res => res.text())
  .then(data => {
    // tampilkan pesan sukses animasi 0.5 detik
    setTimeout(() => {
      tampilPesan("✅ Pesan berhasil dikirim!", "success");
      form.reset();
      namaCounter.innerText = "0 / 30 karakter";
      document.querySelectorAll(".form-control").forEach(el => el.classList.remove("is-valid", "is-invalid"));
    }, 500);
  })
  .catch(err => {
    tampilPesan("❌ Terjadi kesalahan. Silakan coba lagi.", "danger");
    console.error(err);
  })
  .finally(() => {
    sendBtn.disabled = false;
    sendBtn.innerText = "Kirim Pesan";
  });
});

// Fungsi tampil pesan
function tampilPesan(text, type) {
  messageBox.className = `alert alert-${type}`;
  messageBox.innerText = text;
  messageBox.classList.remove("d-none");
}
