// DATA INVENTARIS
const produk = [
    {
        id: 1,
        nama: "Meja Siswa",
        harga: 350000,
        icon: "🪑"
    },
    {
        id: 2,
        nama: "Kursi Siswa",
        harga: 200000,
        icon: "💺"
    },
    {
        id: 3,
        nama: "Papan Tulis",
        harga: 450000,
        icon: "📋"
    },
    {
        id: 4,
        nama: "Proyektor",
        harga: 3500000,
        icon: "📽️"
    },
    {
        id: 5,
        nama: "Komputer",
        harga: 5500000,
        icon: "💻"
    },
    {
        id: 6,
        nama: "Printer",
        harga: 1800000,
        icon: "🖨️"
    },
    {
        id: 7,
        nama: "Lemari Arsip",
        harga: 1200000,
        icon: "🗄️"
    },
    {
        id: 8,
        nama: "Bola Olahraga",
        harga: 150000,
        icon: "⚽"
    }
];

// KERANJANG
let keranjang = [];

// FORMAT RUPIAH
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(angka);
}

// MENAMPILKAN PRODUK
function tampilkanProduk() {
    const container = document.getElementById("produkContainer");

    container.innerHTML = "";

    produk.forEach(item => {
        container.innerHTML += `
            <div class="card">
                <div class="icon">${item.icon}</div>
                <h3>${item.nama}</h3>
                <p class="harga">${formatRupiah(item.harga)}</p>

                <button class="btn-tambah" onclick="tambahKeranjang(${item.id})">
                    + TAMBAH PESANAN
                </button>
            </div>
        `;
    });
}

// TAMBAH PRODUK
function tambahKeranjang(id) {
    const item = keranjang.find(p => p.id === id);

    if (item) {
        item.jumlah++;
    } else {
        const produkDipilih = produk.find(p => p.id === id);

        keranjang.push({
            ...produkDipilih,
            jumlah: 1
        });
    }

    tampilkanKeranjang();
}

// TAMBAH JUMLAH
function tambahJumlah(id) {
    const item = keranjang.find(p => p.id === id);

    if (item) {
        item.jumlah++;
    }

    tampilkanKeranjang();
}

// KURANGI JUMLAH
function kurangJumlah(id) {
    const item = keranjang.find(p => p.id === id);

    if (item) {
        item.jumlah--;

        if (item.jumlah <= 0) {
            keranjang = keranjang.filter(p => p.id !== id);
        }
    }

    tampilkanKeranjang();
}

// HAPUS PRODUK
function hapusProduk(id) {
    keranjang = keranjang.filter(p => p.id !== id);

    tampilkanKeranjang();
}

// MENAMPILKAN KERANJANG
function tampilkanKeranjang() {
    const container = document.getElementById("keranjangList");
    const totalElement = document.getElementById("totalHarga");

    if (keranjang.length === 0) {
        container.innerHTML = `
            <p class="kosong">Keranjang masih kosong.</p>
        `;

        totalElement.textContent = "Rp0";
        return;
    }

    container.innerHTML = "";

    let total = 0;

    keranjang.forEach(item => {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        container.innerHTML += `
            <div class="item-keranjang">
                <h4>${item.icon} ${item.nama}</h4>

                <div class="item-info">
                    <div class="qty">
                        <button onclick="kurangJumlah(${item.id})">−</button>
                        <span>${item.jumlah}</span>
                        <button onclick="tambahJumlah(${item.id})">+</button>
                    </div>

                    <strong>${formatRupiah(subtotal)}</strong>
                </div>

                <span class="hapus" onclick="hapusProduk(${item.id})">
                    Hapus
                </span>
            </div>
        `;
    });

    totalElement.textContent = formatRupiah(total);
}

// PESAN SEKARANG
function pesanSekarang() {
    const nama = document.getElementById("nama").value.trim();
    const kelas = document.getElementById("kelas").value.trim();

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong. Silakan pilih inventaris terlebih dahulu!");
        return;
    }

    if (nama === "" || kelas === "") {
        alert("Silakan isi nama dan kelas terlebih dahulu!");
        return;
    }

    let total = 0;

    keranjang.forEach(item => {
        total += item.harga * item.jumlah;
    });

    alert(
        "PESANAN BERHASIL! 🎉\n\n" +
        "Nama  : " + nama + "\n" +
        "Kelas : " + kelas + "\n" +
        "Total : " + formatRupiah(total) +
        "\n\nTerima kasih telah melakukan pemesanan."
    );

    // Kosongkan keranjang
    keranjang = [];
    tampilkanKeranjang();

    document.getElementById("nama").value = "";
    document.getElementById("kelas").value = "";
}

// JALANKAN SAAT HALAMAN DIBUKA
tampilkanProduk();
tampilkanKeranjang();