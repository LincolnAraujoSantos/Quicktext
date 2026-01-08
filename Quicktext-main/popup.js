const usernameInput = document.getElementById("username");
const saveBtn = document.getElementById("save");
const clearBtn = document.getElementById("clear");
const templatesContainer = document.getElementById("templates");

// Carrega o nome de usuário salvo
chrome.storage.sync.get("username", (data) => {
  if (data.username) usernameInput.value = data.username;
});

// Salva o nome de usuário
saveBtn.onclick = () => {
  chrome.storage.sync.set({ username: usernameInput.value });
  saveBtn.textContent = "Saved!"; // Texto sem ser tudo maiúsculo
  setTimeout(() => saveBtn.textContent = "Save", 1000);
};

// Limpa o nome de usuário
clearBtn.onclick = () => {
  usernameInput.value = "";
  chrome.storage.sync.remove("username");
};

// Busca os templates no JSON
fetch("templates.json")
  .then(res => res.json())
  .then(renderTemplates);

function renderTemplates(data) {
  Object.entries(data).forEach(([section, items]) => {
    const title = document.createElement("div");
    title.className = "section-title";
    
    // CORREÇÃO: Lógica para formatar o título da seção (Ex: shopapp -> ShopApp)
    if (section.toLowerCase() === "shopapp") {
      title.textContent = "ShopApp";
    } else {
      // Transforma apenas a primeira letra em maiúscula (ex: approved -> Approved)
      title.textContent = section.charAt(0).toUpperCase() + section.slice(1).toLowerCase();
    }
    
    templatesContainer.appendChild(title);

    items.forEach(item => {
      const btn = document.createElement("div");
      
      // Verifica se o ID contém "rejected" ou "fail" para aplicar o vermelho
      const isRejected = item.id.toLowerCase().includes("rejected") || item.id.toLowerCase().includes("fail") ? "is-rejected" : "";
      
      btn.className = `cta ${section} ${isRejected}`;
      btn.innerHTML = `
        ${item.label}
        <span class="copy-icon">
          <svg viewBox="0 0 24 24" width="14" height="14">
            <path fill="currentColor" d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v16h13c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 18H8V7h11v16z"/>
          </svg>
        </span>
        <span class="check">✔</span>
      `;  

      btn.onclick = () => copyTemplate(btn, item.template);
      templatesContainer.appendChild(btn);
    });
  });
}

function copyTemplate(btn, template) {
  chrome.storage.sync.get("username", (data) => {
    // Substitui a tag {user_name} globalmente
    const text = template.replace(/{user_name}/g, data.username || "QAer");
    navigator.clipboard.writeText(text);

    // Feedback visual ao copiar
    const check = btn.querySelector(".check");
    const icon = btn.querySelector(".copy-icon");
    
    check.style.display = "block";
    icon.style.display = "none";
    btn.style.filter = "brightness(0.8)";

    // Fecha a janelinha após 1 segundo
    setTimeout(() => window.close(), 1000);
  });
}