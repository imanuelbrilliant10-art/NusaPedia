
const DEFAULT_YEAR = 1964;

function getActiveYear() {
  return localStorage.getItem("nusapedia_year") || DEFAULT_YEAR;
}

function updateYearDisplay() {
  const yearElement = document.getElementById("activeYear");

  if (yearElement) {
    yearElement.textContent = getActiveYear();
  }
}

// Tampilkan tahun pada halaman
updateYearDisplay();

// Fungsi panel admin
const yearInput = document.getElementById("timelineYear");
const saveButton = document.getElementById("saveYear");
const message = document.getElementById("saveMessage");

if (yearInput) {
  yearInput.value = getActiveYear();
}

if (saveButton) {
  saveButton.addEventListener("click", () => {
    const year = Number(yearInput.value);

    if (!Number.isInteger(year) || year < 1900 || year > 2100) {
      message.textContent = "Masukkan tahun antara 1900–2100.";
      return;
    }

    localStorage.setItem("nusapedia_year", year);
    updateYearDisplay();

    message.textContent = `Tahun timeline berhasil diubah menjadi ${year}.`;
  });
}
