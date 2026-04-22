document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menu-Toggle.addEventListener("click", function () {
        nav-links.classList.toggle("active");
    });
});
function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}

function displayStaticCryptoPrices() {
    let prices = ""; 
        prices += "<span>Bitcoin: $105,090.3</span> ";
        prices += "<span>Etherum: $2,510.99</span> ";
        prices += "<span>BNB: $420</span> ";
        prices += "<span>dogecoin: $0.21969</span> ";
        prices += "<span>Solana: $165.73</span> ";
    
        console.log("prices Loaded:", prices);
    document.getElementById("crypto-ticker").innerHTML = prices;
}
displayStaticCryptoPrices();