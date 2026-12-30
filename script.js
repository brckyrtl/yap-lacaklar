const form = document.getElementById("form");
const girdi = document.getElementById("girdi");
const liste = document.getElementById("liste");
const sayac = document.getElementById("sayac");
const temizle = document.getElementById("temizle");

let gorevler = yukle();

// Kayıtlı görevleri tarayıcıdan oku
function yukle() {
  try {
    return JSON.parse(localStorage.getItem("gorevler")) || [];
  } catch (e) {
    return [];
  }
}

// Görevleri tarayıcıya kaydet
function kaydet() {
  try {
    localStorage.setItem("gorevler", JSON.stringify(gorevler));
  } catch (e) {
    // Depolama kapalıysa liste yalnızca sayfa açıkken kalır
  }
}

// Listeyi ekrana çiz
function ciz() {
  liste.innerHTML = "";

  gorevler.forEach((gorev, sira) => {
    const li = document.createElement("li");
    li.classList.toggle("bitti", gorev.bitti);

    const etiket = document.createElement("label");
    const kutu = document.createElement("input");
    kutu.type = "checkbox";
    kutu.checked = gorev.bitti;
    kutu.addEventListener("change", () => {
      gorev.bitti = kutu.checked;
      guncelle();
    });

    const metin = document.createElement("span");
    metin.textContent = gorev.metin;
    etiket.append(kutu, metin);

    const sil = document.createElement("button");
    sil.type = "button";
    sil.className = "sil";
    sil.textContent = "Sil";
    sil.addEventListener("click", () => {
      gorevler.splice(sira, 1);
      guncelle();
    });

    li.append(etiket, sil);
    liste.append(li);
  });

  const kalan = gorevler.filter((g) => !g.bitti).length;
  sayac.textContent = kalan + " görev kaldı";
}

function guncelle() {
  kaydet();
  ciz();
}

form.addEventListener("submit", (olay) => {
  olay.preventDefault();
  const metin = girdi.value.trim();
  if (!metin) return;

  gorevler.push({ metin: metin, bitti: false });
  girdi.value = "";
  guncelle();
});

temizle.addEventListener("click", () => {
  gorevler = gorevler.filter((g) => !g.bitti);
  guncelle();
});

ciz();
