// --- AMBIL ELEMEN DOM ---
const vaultStatus = document.getElementById("vault-status");
const vaultIcon = document.getElementById("vault-icon");
const vaultTitle = document.getElementById("vault-title");
const vaultDesc = document.getElementById("vault-desc");
const dialElements = [
    document.getElementById("dial-0"),
    document.getElementById("dial-1"),
    document.getElementById("dial-2")
];

// Kombinasi Rahasia Brankas & Status Putaran Dial Saat Ini
let secretCombination = [7, 4, 1];
let currentDialValues = [0, 0, 0];
let isUnlocked = false;

// --- 1. FUNGSI PUTAR DIAL (MODULAR ARITHMETIC 0-9) ---
window.spinDial = function(dialIndex, direction) {
    if (isUnlocked) return; // Jika sudah terbuka, dial terkunci

    currentDialValues[dialIndex] = (currentDialValues[dialIndex] + direction + 10) % 10;
    dialElements[dialIndex].textContent = currentDialValues[dialIndex];
};

// --- 2. PERIKSA KOMBINASI KODE ---
window.checkCombination = function() {
    if (isUnlocked) return;

    // Bandingkan array currentDialValues dengan secretCombination
    const isMatch = currentDialValues.every((val, idx) => val === secretCombination[idx]);

    if (isMatch) {
        isUnlocked = true;
        vaultStatus.className = "vault-status unlocked";
        vaultIcon.textContent = "🔓";
        vaultTitle.textContent = "BRANKAS TERBUKA!";
        vaultDesc.textContent = "Selamat! Kombinasi kode rahasia kamu tepat.";
    } else {
        vaultStatus.className = "vault-status locked";
        vaultIcon.textContent = "❌";
        vaultTitle.textContent = "KODE SALAH!";
        vaultDesc.textContent = "Brankas menolak kombinasi tersebut. Coba lagi!";
        
        // Kembalikan ikon gembok setelah jeda singkat
        setTimeout(() => {
            if (!isUnlocked) {
                vaultIcon.textContent = "🔒";
                vaultTitle.textContent = "BRANKAS TERKUNCI";
                vaultDesc.textContent = `Kombinasi aktif: [${secretCombination.join(" - ")}]`;
            }
        }, 1500);
    }
};

// --- 3. RESET ATAU ACAK KODE BARU ---
window.resetVault = function() {
    isUnlocked = false;
    
    // Acak kombinasi rahasia baru antara 0 - 9
    secretCombination = [
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10)
    ];

    // Reset dial ke 0
    currentDialValues = [0, 0, 0];
    for (let i = 0; i < 3; i++) {
        dialElements[i].textContent = currentDialValues[i];
    }

    vaultStatus.className = "vault-status locked";
    vaultIcon.textContent = "🔒";
    vaultTitle.textContent = "BRANKAS TERKUNCI";
    vaultDesc.textContent = "Kombinasi baru telah diacak! Silakan putar dial.";
};

// Inisialisasi tampilan awal
for (let i = 0; i < 3; i++) {
    dialElements[i].textContent = currentDialValues[i];
}
vaultDesc.textContent = `Kunci kombinasi aktif: [${secretCombination.join(" - ")}]`;
