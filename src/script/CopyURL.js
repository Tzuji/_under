function copyURL() {
    let text = document.getElementById("siteURL").innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert("URLをコピーしました🐟");
    });
}