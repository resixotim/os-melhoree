// MENU MOBILE
function toggleMenu() {
    document.getElementById("nav").classList.toggle("show");
}

document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("nav").classList.remove("show");
    });
});

// TESTE DE FPS DO NAVEGADOR
let fpsRunning = false;
let fpsFrame = 0;
let fpsStart = 0;

function startFPSTest() {
    if (fpsRunning) return;

    fpsRunning = true;
    fpsFrame = 0;
    fpsStart = performance.now();

    requestAnimationFrame(measureFPS);
}

function measureFPS(timestamp) {
    if (!fpsRunning) return;

    fpsFrame++;

    const elapsed = timestamp - fpsStart;

    if (elapsed >= 1000) {
        const fps = Math.round(fpsFrame * 1000 / elapsed);

        document.getElementById("fpsValue").textContent =
            fps + " FPS";

        fpsFrame = 0;
        fpsStart = timestamp;
    }

    requestAnimationFrame(measureFPS);
}

function stopFPSTest() {
    fpsRunning = false;
}

// ESTIMATIVA DA TAXA DE ATUALIZAÇÃO
let hzRunning = false;
let hzFrames = 0;
let hzStart = 0;

function startHzTest() {
    if (hzRunning) return;

    hzRunning = true;
    hzFrames = 0;
    hzStart = performance.now();

    requestAnimationFrame(measureHz);
}

function measureHz(timestamp) {
    if (!hzRunning) return;

    hzFrames++;

    const elapsed = timestamp - hzStart;

    if (elapsed >= 3000) {
        const hz = Math.round(hzFrames * 1000 / elapsed);

        document.getElementById("hzValue").textContent =
            hz + " Hz";

        hzRunning = false;
        return;
    }

    requestAnimationFrame(measureHz);
}

// ADMINISTRAÇÃO
// TROQUE A SENHA ANTES DE PUBLICAR O SITE.
const ADMIN_PASSWORD = "resi120";

function openAdmin() {
    document.getElementById("adminModal").classList.add("active");
}

function closeAdmin() {
    document.getElementById("adminModal").classList.remove("active");
}

function loginAdmin() {
    const password =
        document.getElementById("adminPassword").value;

    if (password === ADMIN_PASSWORD) {
        document.getElementById("loginArea").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        document.getElementById("loginError").textContent = "";
    } else {
        document.getElementById("loginError").textContent =
            "Senha incorreta!";
    }
}

function logoutAdmin() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("loginArea").style.display = "block";
    document.getElementById("adminPassword").value = "";
}

function publishUpdate() {
    const title = document.getElementById("updateTitle").value.trim();
    const description = document.getElementById("updateText").value.trim();

    if (!title || !description) {
        alert("Preencha o título e a descrição!");
        return;
    }

    const updates = JSON.parse(
        localStorage.getItem("resiUpdates") || "[]"
    );

    updates.unshift({
        title: title,
        description: description,
        date: new Date().toLocaleDateString("pt-BR")
    });

    localStorage.setItem("resiUpdates", JSON.stringify(updates));

    document.getElementById("updateTitle").value = "";
    document.getElementById("updateText").value = "";

    renderUpdates();

    alert("Atualização publicada!");
}

function renderUpdates() {
    const container = document.getElementById("updatesList");

    const updates = JSON.parse(
        localStorage.getItem("resiUpdates") || "[]"
    );

    container.innerHTML = `
        <div class="update">
            <span>RESI OTIMIZAÇÃO</span>
            <h3>Central de otimização disponível</h3>
            <p>Confira nossos tutoriais para celular e computador.</p>
        </div>
    `;

    updates.forEach(update => {
        const item = document.createElement("div");
        item.className = "update";

        const brand = document.createElement("span");
        brand.textContent = "RESI OTIMIZAÇÃO • " + update.date;

        const title = document.createElement("h3");
        title.textContent = update.title;

        const description = document.createElement("p");
        description.textContent = update.description;

        item.append(brand, title, description);
        container.appendChild(item);
    });
}

renderUpdates();