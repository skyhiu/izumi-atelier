// ================================================
// Izumi Atelier - Digital Store & Order Management
// ================================================

// ---------- 1. DATA PRODUK ----------
// Data awal katalog. "model" menentukan bentuk ilustrasi, "warna" warna tasnya.
// Stok disimpan di localStorage agar berkurang setelah dipesan.
const produkAwal = [
  { id: 1, nama: "Sora Canvas Backpack", kategori: "Ransel", harga: 285000, stok: 12, model: "ransel", warna: "#5b7fd9" },
  { id: 2, nama: "Bentala Laptop Backpack", kategori: "Ransel", harga: 425000, stok: 8, model: "ransel", warna: "#2c3e70" },
  { id: 3, nama: "Kirana Leather Sling", kategori: "Selempang", harga: 350000, stok: 6, model: "selempang", warna: "#4caf7a" },
  { id: 4, nama: "Nara Mini Crossbody", kategori: "Selempang", harga: 145000, stok: 15, model: "selempang", warna: "#f2b8c6" },
  { id: 5, nama: "Laras Everyday Tote", kategori: "Tote Bag", harga: 75000, stok: 25, model: "tote", warna: "#f3ead8" },
  { id: 6, nama: "Sekar Batik Tote", kategori: "Tote Bag", harga: 120000, stok: 10, model: "tote", warna: "#8e6cc8" },
  { id: 7, nama: "Arka Bifold Wallet", kategori: "Dompet", harga: 165000, stok: 20, model: "dompet", warna: "#3a5aa8" },
  { id: 8, nama: "Dahayu Long Wallet", kategori: "Dompet", harga: 189000, stok: 0, model: "dompet", warna: "#e89aae" },
  { id: 9, nama: "Wira Leather Briefcase", kategori: "Tas Kerja", harga: 520000, stok: 5, model: "kerja", warna: "#26324f" },
  { id: 10, nama: "Kelana Cabin Luggage", kategori: "Koper", harga: 699000, stok: 4, model: "koper", warna: "#7fb3c9" },
];

// ---------- 1b. IKON (SVG garis) ----------
// Setiap ikon berupa potongan SVG; dipasang ke elemen yang punya atribut data-ikon.
const IKON = {
  bag: '<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  grid: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/>',
  cart: '<circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2 3h3l2.5 12h11l2-8H6.2"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  truck: '<path d="M2 6h11v10H2zM13 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  leaf: '<path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"/><path d="M5 19l7-7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
};

function ikon(nama) {
  return (
    '<svg class="ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + IKON[nama] + "</svg>"
  );
}

function pasangIkon() {
  document.querySelectorAll("[data-ikon]").forEach(function (el) {
    el.innerHTML = ikon(el.dataset.ikon);
  });
}

// ---------- 1c. ILUSTRASI TAS (SVG) ----------
// Menggambar tas sesuai model dan warnanya.
function ilustrasi(model, warna) {
  const g = 'stroke="#2b211b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  const bentuk = {
    ransel:
      '<path d="M48 30a12 12 0 0 1 24 0" fill="none" ' + g + "/>" +
      '<rect x="32" y="30" width="56" height="70" rx="18" fill="' + warna + '" ' + g + "/>" +
      '<rect x="42" y="66" width="36" height="24" rx="6" fill="#fff" fill-opacity=".18" ' + g + "/>" +
      '<path d="M42 44h36" ' + g + "/>" +
      '<circle cx="60" cy="52" r="2.5" fill="#d9b26f"/>',
    selempang:
      '<path d="M30 58C34 20 86 20 90 58" fill="none" ' + g + "/>" +
      '<rect x="28" y="54" width="64" height="44" rx="12" fill="' + warna + '" ' + g + "/>" +
      '<path d="M28 66c0-8 6-12 12-12h40c6 0 12 4 12 12v6H28z" fill="#000" fill-opacity=".12" ' + g + "/>" +
      '<rect x="56" y="70" width="8" height="8" rx="2" fill="#d9b26f" ' + g + "/>",
    tote:
      '<path d="M44 46c0-18 32-18 32 0" fill="none" ' + g + "/>" +
      '<path d="M30 46h60l-6 54H36z" fill="' + warna + '" ' + g + "/>" +
      '<path d="M40 60h40" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>',
    dompet:
      '<rect x="24" y="40" width="72" height="48" rx="8" fill="' + warna + '" ' + g + "/>" +
      '<path d="M24 52h72" ' + g + "/>" +
      '<rect x="70" y="58" width="26" height="16" rx="5" fill="#000" fill-opacity=".14" ' + g + "/>" +
      '<circle cx="80" cy="66" r="3" fill="#d9b26f"/>',
    kerja:
      '<path d="M48 40v-8h24v8" fill="none" ' + g + "/>" +
      '<rect x="22" y="40" width="76" height="54" rx="8" fill="' + warna + '" ' + g + "/>" +
      '<path d="M22 60h76" ' + g + "/>" +
      '<rect x="54" y="55" width="12" height="10" rx="2" fill="#d9b26f" ' + g + "/>",
    koper:
      '<path d="M52 30V18h16v12" fill="none" ' + g + "/>" +
      '<rect x="36" y="30" width="48" height="70" rx="10" fill="' + warna + '" ' + g + "/>" +
      '<path d="M50 40v50M70 40v50" stroke="#fff" stroke-opacity=".3" stroke-width="2.5"/>' +
      '<circle cx="46" cy="104" r="4" fill="#2b211b"/><circle cx="74" cy="104" r="4" fill="#2b211b"/>',
  };
  return (
    '<svg viewBox="0 0 120 120" class="ilustrasi">' +
    '<ellipse cx="60" cy="108" rx="34" ry="4" fill="#2b211b" fill-opacity=".08"/>' +
    bentuk[model] + "</svg>"
  );
}

const ONGKIR = 20000; // ongkos kirim tetap per pesanan
const STATUS_PESANAN = ["Menunggu Pembayaran", "Diproses", "Dikirim", "Selesai", "Dibatalkan"];

// ---------- 2. PENYIMPANAN (localStorage) ----------
// Membaca data dari localStorage; kalau belum ada, pakai nilai awal.
function ambilData(kunci, nilaiAwal) {
  const data = localStorage.getItem(kunci);
  return data ? JSON.parse(data) : nilaiAwal;
}

function simpanData(kunci, nilai) {
  localStorage.setItem(kunci, JSON.stringify(nilai));
}

let produk = ambilData("produk", produkAwal);
let keranjang = ambilData("keranjang", []); // isi: { id, jumlah }
let daftarPesanan = ambilData("pesanan", []);
let kategoriAktif = "Semua";

// ---------- 3. FUNGSI BANTU ----------
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function cariProduk(id) {
  return produk.find(function (p) {
    return p.id === id;
  });
}

function tampilkanNotifikasi(pesan, warna) {
  const notif = document.getElementById("notifikasi");
  notif.textContent = pesan;
  notif.style.background = warna || "#27ae60";
  notif.classList.add("tampil");
  setTimeout(function () {
    notif.classList.remove("tampil");
  }, 2000);
}

// ---------- 4. NAVIGASI HALAMAN ----------
function bukaHalaman(namaHalaman) {
  document.querySelectorAll(".halaman").forEach(function (h) {
    h.classList.remove("aktif");
  });
  document.querySelectorAll(".nav-btn").forEach(function (b) {
    b.classList.remove("aktif");
  });
  document.getElementById(namaHalaman).classList.add("aktif");
  document.querySelector('[data-halaman="' + namaHalaman + '"]').classList.add("aktif");

  if (namaHalaman === "keranjang") tampilkanKeranjang();
  if (namaHalaman === "pesanan") tampilkanPesanan();
}

document.querySelectorAll(".nav-btn").forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    bukaHalaman(tombol.dataset.halaman);
  });
});

// ---------- 5. KATALOG: KATEGORI, PENCARIAN, URUTAN ----------
function tampilkanKategori() {
  const semuaKategori = ["Semua"];
  produk.forEach(function (p) {
    if (!semuaKategori.includes(p.kategori)) semuaKategori.push(p.kategori);
  });

  const wadah = document.getElementById("daftarKategori");
  wadah.innerHTML = "";
  semuaKategori.forEach(function (kat) {
    const tombol = document.createElement("button");
    tombol.className = "btn-kategori" + (kat === kategoriAktif ? " aktif" : "");
    tombol.textContent = kat;
    tombol.addEventListener("click", function () {
      kategoriAktif = kat;
      tampilkanKategori();
      tampilkanProduk();
    });
    wadah.appendChild(tombol);
  });
}

function tampilkanProduk() {
  const kataKunci = document.getElementById("cari").value.toLowerCase();
  const urutan = document.getElementById("urutkan").value;

  // Saring berdasarkan kategori dan kata kunci
  let hasil = produk.filter(function (p) {
    const cocokKategori = kategoriAktif === "Semua" || p.kategori === kategoriAktif;
    const cocokNama = p.nama.toLowerCase().includes(kataKunci);
    return cocokKategori && cocokNama;
  });

  // Urutkan berdasarkan harga
  if (urutan === "termurah") hasil.sort((a, b) => a.harga - b.harga);
  if (urutan === "termahal") hasil.sort((a, b) => b.harga - a.harga);

  const wadah = document.getElementById("daftarProduk");
  wadah.innerHTML = "";

  if (hasil.length === 0) {
    wadah.innerHTML = '<p class="kosong">Produk tidak ditemukan.</p>';
    return;
  }

  hasil.forEach(function (p) {
    const habis = p.stok === 0;
    const kartu = document.createElement("div");
    kartu.className = "kartu";
    kartu.innerHTML =
      '<div class="gambar-produk">' + ilustrasi(p.model, p.warna) + "</div>" +
      '<span class="label-kategori">' + p.kategori + "</span>" +
      "<h3>" + p.nama + "</h3>" +
      '<p class="harga">' + formatRupiah(p.harga) + "</p>" +
      '<p class="stok' + (habis ? " habis" : "") + '">' +
      (habis ? "Stok habis" : "Stok: " + p.stok) + "</p>" +
      '<button class="btn-utama"' + (habis ? " disabled" : "") + ">" + ikon("cart") + " Tambah</button>";

    kartu.querySelector("button").addEventListener("click", function () {
      tambahKeKeranjang(p.id);
    });
    wadah.appendChild(kartu);
  });
}

document.getElementById("cari").addEventListener("input", tampilkanProduk);
document.getElementById("urutkan").addEventListener("change", tampilkanProduk);

// ---------- 6. KERANJANG BELANJA ----------
function tambahKeKeranjang(id) {
  const p = cariProduk(id);
  const item = keranjang.find((k) => k.id === id);

  if (item) {
    if (item.jumlah >= p.stok) {
      tampilkanNotifikasi("Jumlah melebihi stok tersedia!", "#c0392b");
      return;
    }
    item.jumlah++;
  } else {
    keranjang.push({ id: id, jumlah: 1 });
  }

  simpanData("keranjang", keranjang);
  perbaruiBadge();
  tampilkanNotifikasi(p.nama + " masuk keranjang");
}

function ubahJumlah(id, perubahan) {
  const item = keranjang.find((k) => k.id === id);
  const p = cariProduk(id);
  const jumlahBaru = item.jumlah + perubahan;

  if (jumlahBaru > p.stok) {
    tampilkanNotifikasi("Jumlah melebihi stok tersedia!", "#c0392b");
    return;
  }
  if (jumlahBaru <= 0) {
    hapusDariKeranjang(id);
    return;
  }

  item.jumlah = jumlahBaru;
  simpanData("keranjang", keranjang);
  tampilkanKeranjang();
}

function hapusDariKeranjang(id) {
  keranjang = keranjang.filter((k) => k.id !== id);
  simpanData("keranjang", keranjang);
  tampilkanKeranjang();
}

function hitungSubtotal() {
  let subtotal = 0;
  keranjang.forEach(function (item) {
    subtotal += cariProduk(item.id).harga * item.jumlah;
  });
  return subtotal;
}

function perbaruiBadge() {
  let jumlah = 0;
  keranjang.forEach((item) => (jumlah += item.jumlah));
  document.getElementById("jumlahKeranjang").textContent = jumlah;
}

function tampilkanKeranjang() {
  const wadah = document.getElementById("isiKeranjang");
  const panel = document.getElementById("panelPesan");
  wadah.innerHTML = "";

  if (keranjang.length === 0) {
    wadah.innerHTML = '<p class="kosong">Keranjang masih kosong. Silakan pilih tas di Katalog.</p>';
    panel.style.display = "none";
    perbaruiBadge();
    return;
  }

  panel.style.display = "block";

  keranjang.forEach(function (item) {
    const p = cariProduk(item.id);
    const baris = document.createElement("div");
    baris.className = "item-keranjang";
    baris.innerHTML =
      '<div class="ikon-keranjang">' + ilustrasi(p.model, p.warna) + "</div>" +
      '<div class="info"><strong>' + p.nama + "</strong><br>" +
      formatRupiah(p.harga) + " × " + item.jumlah + " = " +
      formatRupiah(p.harga * item.jumlah) + "</div>" +
      '<div class="jumlah"><button class="kurang">' + ikon("minus") + "</button>" +
      "<span>" + item.jumlah + "</span>" +
      '<button class="tambah">' + ikon("plus") + "</button></div>" +
      '<button class="btn-hapus" title="Hapus">' + ikon("trash") + "</button>";

    baris.querySelector(".kurang").addEventListener("click", () => ubahJumlah(item.id, -1));
    baris.querySelector(".tambah").addEventListener("click", () => ubahJumlah(item.id, 1));
    baris.querySelector(".btn-hapus").addEventListener("click", () => hapusDariKeranjang(item.id));
    wadah.appendChild(baris);
  });

  const subtotal = hitungSubtotal();
  document.getElementById("subtotal").textContent = formatRupiah(subtotal);
  document.getElementById("ongkir").textContent = formatRupiah(ONGKIR);
  document.getElementById("total").textContent = formatRupiah(subtotal + ONGKIR);
  perbaruiBadge();
}

// ---------- 7. PEMESANAN ----------
document.getElementById("formPesanan").addEventListener("submit", function (event) {
  event.preventDefault(); // cegah halaman ter-refresh

  const nama = document.getElementById("namaPemesan").value.trim();
  const hp = document.getElementById("hpPemesan").value.trim();
  const alamat = document.getElementById("alamatPemesan").value.trim();
  const metode = document.getElementById("metodeBayar").value;
  const pesanError = document.getElementById("pesanError");

  // Validasi input
  if (nama === "" || hp === "" || alamat === "" || metode === "") {
    pesanError.textContent = "Semua data pemesan wajib diisi!";
    return;
  }
  if (!/^08[0-9]{8,11}$/.test(hp)) {
    pesanError.textContent = "Nomor HP harus diawali 08 dan berisi 10-13 angka.";
    return;
  }
  pesanError.textContent = "";

  // Buat data pesanan
  const subtotal = hitungSubtotal();
  const pesananBaru = {
    id: "ORD-" + Date.now(),
    tanggal: new Date().toLocaleString("id-ID"),
    nama: nama,
    hp: hp,
    alamat: alamat,
    metode: metode,
    item: keranjang.map(function (item) {
      const p = cariProduk(item.id);
      return { nama: p.nama, harga: p.harga, jumlah: item.jumlah };
    }),
    total: subtotal + ONGKIR,
    status: "Menunggu Pembayaran",
  };

  // Kurangi stok produk
  keranjang.forEach(function (item) {
    cariProduk(item.id).stok -= item.jumlah;
  });

  daftarPesanan.unshift(pesananBaru); // pesanan terbaru di atas
  keranjang = [];
  simpanData("pesanan", daftarPesanan);
  simpanData("keranjang", keranjang);
  simpanData("produk", produk);

  this.reset();
  perbaruiBadge();
  tampilkanProduk();
  tampilkanNotifikasi("Pesanan " + pesananBaru.id + " berhasil dibuat!");
  bukaHalaman("pesanan");
});

// ---------- 8. MANAJEMEN PESANAN ----------
function tampilkanPesanan() {
  const wadah = document.getElementById("daftarPesanan");
  wadah.innerHTML = "";

  if (daftarPesanan.length === 0) {
    wadah.innerHTML = '<p class="kosong">Belum ada pesanan.</p>';
    return;
  }

  daftarPesanan.forEach(function (ps) {
    const kartu = document.createElement("div");
    kartu.className = "kartu-pesanan " + ps.status;

    let daftarItem = "";
    ps.item.forEach(function (it) {
      daftarItem += "<li>" + it.nama + " × " + it.jumlah + " (" + formatRupiah(it.harga * it.jumlah) + ")</li>";
    });

    let pilihanStatus = "";
    STATUS_PESANAN.forEach(function (st) {
      pilihanStatus += "<option" + (st === ps.status ? " selected" : "") + ">" + st + "</option>";
    });

    kartu.innerHTML =
      '<div class="kepala-pesanan"><strong>' + ps.id + "</strong><span>" + ps.tanggal + "</span></div>" +
      "<p>" + ps.nama + " | " + ps.hp + "</p>" +
      "<p>" + ps.alamat + "</p>" +
      "<ul>" + daftarItem + "</ul>" +
      "<p>Pembayaran: " + ps.metode + " | <strong>Total: " + formatRupiah(ps.total) + "</strong></p>" +
      '<p>Status: <select class="ubah-status"' + (ps.status === "Dibatalkan" ? " disabled" : "") + ">" + pilihanStatus + "</select></p>";

    kartu.querySelector(".ubah-status").addEventListener("change", function () {
      ubahStatus(ps.id, this.value);
    });
    wadah.appendChild(kartu);
  });
}

function ubahStatus(idPesanan, statusBaru) {
  const ps = daftarPesanan.find((p) => p.id === idPesanan);

  // Pesanan dibatalkan: kembalikan stok
  if (statusBaru === "Dibatalkan" && ps.status !== "Dibatalkan") {
    ps.item.forEach(function (it) {
      const p = produk.find((x) => x.nama === it.nama);
      if (p) p.stok += it.jumlah;
    });
    simpanData("produk", produk);
    tampilkanProduk();
  }

  ps.status = statusBaru;
  simpanData("pesanan", daftarPesanan);
  tampilkanPesanan();
  tampilkanNotifikasi("Status " + idPesanan + " menjadi " + statusBaru);
}

// ---------- 9. JALANKAN SAAT HALAMAN DIMUAT ----------
pasangIkon();
document.getElementById("heroIlustrasi").innerHTML =
  ilustrasi("ransel", "#5b7fd9") + ilustrasi("tote", "#f2b8c6");
tampilkanKategori();
tampilkanProduk();
perbaruiBadge();
