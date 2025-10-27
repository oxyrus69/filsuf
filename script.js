// script.js

// Fungsi untuk memuat data filsuf ke template
function loadPhilosopherData() {
  // 1. Dapatkan ID filsuf dari URL (?id=...)
  const urlParams = new URLSearchParams(window.location.search);
  const philosopherId = urlParams.get("id"); // misal: 'nietzsche'

  // 2. Cek apakah ID ada dan data filsuf ada di data.js
  if (!philosopherId || !philosophersData || !philosophersData[philosopherId]) {
    // Tampilkan pesan error atau redirect ke halaman utama
    document.title = "Filsuf Tidak Ditemukan - Dunia Filsafat";
    const mainContent = document.querySelector("main");
    if (mainContent)
      mainContent.innerHTML =
        '<p class="text-center text-red-600 font-bold">Data filsuf tidak ditemukan.</p>';
    console.error(
      "ID Filsuf tidak valid atau data tidak ditemukan:",
      philosopherId
    );
    return; // Hentikan eksekusi
  }

  // 3. Ambil data filsuf yang sesuai
  const data = philosophersData[philosopherId];

  // 4. Isi elemen HTML dengan data
  document.title = `${data.name} - Dunia Filsafat`; // Update judul tab

  // Kolom Kiri
  document.getElementById("philosopher-image").src = data.imagePath || "";
  document.getElementById("philosopher-image").alt = `Foto ${data.name}`;
  document.getElementById("philosopher-name").textContent = data.name;
  document.getElementById("philosopher-years").textContent = data.years || "";
  document.getElementById("philosopher-origin").textContent =
    data.origin || "-";
  document.getElementById("philosopher-schools").textContent =
    data.schools || "-";

  // Kolom Tengah
  document.getElementById("philosopher-bio").textContent =
    data.bio || "Biografi tidak tersedia.";

  const ideasList = document.getElementById("philosopher-ideas");
  ideasList.innerHTML = ""; // Kosongkan placeholder
  if (data.ideas && data.ideas.length > 0) {
    data.ideas.forEach((idea) => {
      const li = document.createElement("li");
      li.innerHTML = `<strong class="font-semibold text-gray-900">${idea.title}:</strong> ${idea.description}`;
      ideasList.appendChild(li);
    });
  } else {
    ideasList.innerHTML = "<li>Informasi pemikiran belum tersedia.</li>";
  }

  const quotesDiv = document.getElementById("philosopher-quotes");
  quotesDiv.innerHTML = ""; // Kosongkan placeholder
  if (data.quotes && data.quotes.length > 0) {
    data.quotes.forEach((quote) => {
      const blockquote = document.createElement("blockquote");
      blockquote.className =
        "text-xl italic text-gray-800 border-l-4 border-blue-500 pl-4 py-2 bg-blue-50 rounded-r-lg mb-4";
      blockquote.textContent = `"${quote}"`;
      quotesDiv.appendChild(blockquote);
    });
  } else {
    quotesDiv.innerHTML =
      '<p class="text-gray-500">Kutipan belum tersedia.</p>';
  }

  const readingList = document.getElementById("philosopher-reading");
  readingList.innerHTML = ""; // Kosongkan placeholder
  if (data.furtherReading && data.furtherReading.length > 0) {
    data.furtherReading.forEach((item) => {
      const li = document.createElement("li");
      if (item.isBook) {
        li.innerHTML = `<em class="text-gray-500">${item.text}</em>`;
      } else {
        li.innerHTML = `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="hover:underline hover:text-blue-800">${item.text}</a>`;
      }
      readingList.appendChild(li);
    });
  } else {
    readingList.innerHTML = "<li>Informasi bacaan lanjut belum tersedia.</li>";
  }

  // Kolom Kanan (Sidebar Lainnya)
  const othersList = document.getElementById("other-philosophers");
  othersList.innerHTML = ""; // Kosongkan placeholder
  // Loop semua filsuf di data.js
  for (const id in philosophersData) {
    // Jangan tampilkan link ke diri sendiri
    if (id !== philosopherId) {
      const otherData = philosophersData[id];
      const li = document.createElement("li");
      li.innerHTML = `<a href="filsuf-template.html?id=${id}" class="text-blue-600 hover:underline hover:text-blue-800 transition duration-150 ease-in-out block p-2 rounded hover:bg-gray-100">${otherData.name}</a>`;
      othersList.appendChild(li);
    }
  }
}

// Modifikasi event listener DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  // Tentukan path relatif
  const isIndexPage =
    window.location.pathname === "/" ||
    window.location.pathname.endsWith("index.html");
  const isTemplatePage = window.location.pathname.includes(
    "filsuf-template.html"
  ); // Cek jika ini halaman template
  const basePath = isIndexPage ? "" : isTemplatePage ? "" : "../"; // Sesuaikan path

  // Muat navbar dan footer
  loadComponent("#navbar-placeholder", `${basePath}_includes/navbar.html`).then(
    () => {
      // !!! TAMBAHKAN KODE INI SETELAH NAVBAR DIMUAT !!!
      if (isTemplatePage) {
        const navbarActionPlaceholder = document.getElementById(
          "navbar-action-placeholder"
        );
        if (navbarActionPlaceholder) {
          // Buat elemen tombol kembali
          const backButton = document.createElement("a");
          backButton.href = "index.html"; // Link ke homepage
          backButton.className =
            "text-sm font-medium text-gray-600 hover:text-blue-600 transition inline-flex items-center";
          backButton.innerHTML = `
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4 mr-1">
                   <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
               </svg>
               Kembali
           `;
          // Masukkan tombol ke placeholder
          navbarActionPlaceholder.appendChild(backButton);
        }
      }
    }
  );
  loadComponent("#footer-placeholder", `${basePath}_includes/footer.html`);

  // JIKA INI HALAMAN TEMPLATE, panggil fungsi pemuat data
  if (isTemplatePage) {
    loadPhilosopherData();
  }

  // Inisialisasi AOS dan lainnya (setelah sedikit delay)
  setTimeout(() => {
    AOS.init({ duration: 800, once: true });

    // Update tahun footer (pastikan footer sudah dimuat)
    const yearElement = document.getElementById("current-year");
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    } else {
      // Coba lagi setelah delay lebih lama jika footer belum ada
      setTimeout(() => {
        const yearElementRetry = document.getElementById("current-year");
        if (yearElementRetry)
          yearElementRetry.textContent = new Date().getFullYear();
      }, 500);
    }

    // Setup Scroll to Top (pastikan tombol sudah dimuat)
    setupScrollToTop();
  }, 100);
});

// Fungsi untuk memuat komponen HTML eksternal
async function loadComponent(selector, url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Gagal memuat ${url}: ${response.statusText}`);
    }
    const html = await response.text();
    const element = document.querySelector(selector);
    if (element) {
      element.innerHTML = html;
    } else {
      console.warn(`Elemen dengan selector "${selector}" tidak ditemukan.`);
    }
  } catch (error) {
    console.error("Error memuat komponen:", error);
  }
}

// Panggil fungsi untuk memuat navbar dan footer saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
  // Tentukan path relatif berdasarkan lokasi file HTML
  // Jika file HTML ada di root (index.html):
  if (
    window.location.pathname === "/" ||
    window.location.pathname.endsWith("index.html")
  ) {
    loadComponent("#navbar-placeholder", "_includes/navbar.html");
    loadComponent("#footer-placeholder", "_includes/footer.html");
  }
  // Jika file HTML ada di dalam folder 'filsuf/'
  else if (window.location.pathname.includes("/filsuf/")) {
    loadComponent("#navbar-placeholder", "../_includes/navbar.html"); // Naik satu level
    loadComponent("#footer-placeholder", "../_includes/footer.html"); // Naik satu level
  }

  // Inisialisasi AOS setelah komponen dasar dimuat (beri sedikit delay)
  // Pindahkan inisialisasi AOS ke sini
  setTimeout(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, 100); // Delay 100ms

  // Update tahun footer (dipindahkan ke sini juga)
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  } else {
    console.warn('Elemen "current-year" tidak ditemukan.');
  }

  // Pindahkan kode Scroll to Top ke sini juga
  setupScrollToTop();
});

// Fungsi untuk Scroll to Top (pindahkan dari bawah)
function setupScrollToTop() {
  const scrollToTopBtn = document.getElementById("scrollToTopBtn");
  if (!scrollToTopBtn) return; // Keluar jika tombol tidak ada

  const toggleScrollTopButton = () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.remove("hidden");
      scrollToTopBtn.classList.add("block");
    } else {
      scrollToTopBtn.classList.add("hidden");
      scrollToTopBtn.classList.remove("block");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.addEventListener("scroll", toggleScrollTopButton);
  scrollToTopBtn.addEventListener("click", scrollToTop);
}
