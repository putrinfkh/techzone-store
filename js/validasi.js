// ===============================
// VALIDASI FORM TRANSAKSI
// ===============================

const formTransaksi = document.getElementById("formTransaksi");

if (formTransaksi) {

    formTransaksi.addEventListener("submit", function (e) {

        e.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const barang = document.getElementById("barang").value;
        const jumlah = document.getElementById("jumlah").value;
        const kategori = document.getElementById("kategori").value;
        const tanggal = document.getElementById("tanggal").value;
        const pembayaran = document.getElementById("pembayaran").value;
        const catatan = document.getElementById("catatan").value.trim();

        if (
            nama === "" ||
            barang === "" ||
            jumlah === "" ||
            kategori === "" ||
            tanggal === "" ||
            pembayaran === "" ||
            catatan === ""
        ) {

            alert("Harap lengkapi seluruh data transaksi.");

            return;

        }

        alert("Transaksi berhasil disimpan.");

        formTransaksi.reset();

    });

}


// ===============================
// VALIDASI LOGIN
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();

        const password = document.getElementById("password").value.trim();

        if (username === "" || password === "") {

            alert("Username dan Password wajib diisi.");

            return;

        }

        alert("Login berhasil.");

        loginForm.reset();

    });

}


// ===============================
// SHOW PASSWORD
// ===============================

const togglePassword = document.getElementById("togglePassword");

if (togglePassword) {

    togglePassword.addEventListener("click", function () {

        const password = document.getElementById("password");

        if (password.type === "password") {

            password.type = "text";

            togglePassword.classList.remove("fa-eye");

            togglePassword.classList.add("fa-eye-slash");

        } else {

            password.type = "password";

            togglePassword.classList.remove("fa-eye-slash");

            togglePassword.classList.add("fa-eye");

        }

    });

}