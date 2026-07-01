// Modul 13: script interaksi tombol ubah deskripsi
const deskripsi = document.getElementById("deskripsi");
const btnUbah = document.getElementById("btnUbah");

btnUbah.addEventListener("click", function() {
  deskripsi.textContent = "Deskripsi berhasil diubah menggunakan JavaScript.";
  deskripsi.style.fontWeight = "bold";
});