function calistir() {
    let mesafe = Math.floor(Math.random() * 100); // 0-100 arası rastgele mesafe
    let sonucEkrani = document.getElementById("sonuc");
    
    if(mesafe < 20) {
        sonucEkrani.innerHTML = "DİKKAT! Engel çok yakın: " + mesafe + " cm! (BİP BİP BİP)";
        sonucEkrani.style.color = "red";
    } else {
        sonucEkrani.innerHTML = "Yol temiz. Mesafe: " + mesafe + " cm.";
        sonucEkrani.style.color = "green";
    }
}
