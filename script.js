const parentContainer = document.querySelector('.read-more-container');

if (parentContainer) {
    parentContainer.addEventListener('click', event => {
        const current = event.target;

        const isReadMoreBtn = current.className.includes('read-more-btn');
        if (!isReadMoreBtn) return;

        const currentText = event.target.parentNode.querySelector('.read-more-text');

        currentText.classList.toggle('read-more-text--show');

        current.textContent = current.textContent.includes('Read More')
            ? "Read Less..."
            : "Read More...";
    });
}

function fetchJson() {
    fetch('team.json')
        .then((response) => response.json())
        .then((json) => processJson(json));
}

function processJson(json) {
    let html = "";

    json.workers.forEach(worker => {
        let htmlChunk =
            `<li>${worker.name} – ${worker.role}</li>`;
        
        html = html + htmlChunk;
    });

    document.getElementById("teamList").innerHTML = html;
}
fetchJson();

function searchSite(event) {
    event.preventDefault();

    let query = document.getElementById("searchInput").value.toLowerCase();

    const pages = [
        { name: "Home", url: "index.html", keywords: ["home", "welcome"] },
        { name: "About", url: "about.html", keywords: ["about", "history"] },
        { name: "Events", url: "events.html", keywords: ["events", "activities"] },
        { name: "Membership", url: "membership.html", keywords: ["member", "join"] },
        { name: "Archives", url: "archives.html", keywords: ["archives", "records"] },
        { name: "Contact", url: "contact.html", keywords: ["contact", "email"] }
    ];
    for (let page of pages) {
        if (page.keywords.some(keyword => query.includes(keyword))) {
            window.location.href = page.url;
            return;
        }
    }

    alert("No results found");
}
let fontSize = 16;

function increaseText() {
    fontSize = fontSize + 2;
    document.body.style.fontSize = fontSize + "px";
}

function decreaseText() {
    fontSize = fontSize - 2;
    document.body.style.fontSize = fontSize + "px";
}