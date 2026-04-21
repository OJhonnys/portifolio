function closeWindow(id) {
    document.getElementById(`window-${id}`).remove();
}

// --- Drag and Drop Logic for Desktop Icons ---

const folders = document.querySelectorAll('.icon-group, .trash-container, #window-calculator, .window');
let activeFolder = null;
let offsetX, offsetY;

folders.forEach(folder => {
    folder.addEventListener('mousedown', (e) => {
        // Só inicia o drag se for o botão esquerdo do mouse
        if (e.button !== 0) return;

        activeFolder = folder;
        
        // Calcula a distância entre o clique e o canto da pasta
        const rect = activeFolder.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        // Traz a pasta para a frente enquanto arrasta
        activeFolder.style.zIndex = "1000";
    });
});

document.addEventListener('mousemove', (e) => {
    if (!activeFolder) return;

    // Define a nova posição baseada no mouse
    let x = e.clientX - offsetX;
    let y = e.clientY - offsetY;

    // Aplica a posição
    activeFolder.style.left = x + 'px';
    activeFolder.style.top = y + 'px';
    activeFolder.style.right = 'auto'; // Anula o alinhamento à direita anterior
});

document.addEventListener('mouseup', () => {
    if (activeFolder) {
        activeFolder.style.zIndex = ""; // Reseta o z-index
        activeFolder = null;
    }
});

// No seu ícone da Dock:
// <img src="github-icon.png" onclick="openGitHub()">

function openGitHub() {
    const win = document.getElementById("github-window");
    win.style.display = "block"; // Faz a janela aparecer
}

function closeWindow() {
    const win = document.getElementById("github-window");
    win.style.display = "none"; // Esconde a janela
}