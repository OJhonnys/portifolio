// Dock Magnification Effect
const dockIcons = document.querySelectorAll('.app');

document.addEventListener('mousemove', (e) => {
    dockIcons.forEach(icon => {
        // Get the center of the icon
        const rect = icon.getBoundingClientRect();
        const iconCenter = rect.left + rect.width / 2;
        
        // Calculate distance between mouse and icon center
        const distance = Math.abs(e.clientX - iconCenter);
        
        // Set the scale based on distance (closer = bigger)
        // Adjust '100' to change how wide the "wave" effect is
        let scale = 1 + Math.max(0, (100 - distance) / 100);
        
        // Limit the maximum scale to 1.1x
        if (scale > 1.1) scale = 1.1;
        
        icon.style.transform = `scale(${scale}) translateY(-${(scale - 1) * 20}px)`;
    });
});

// Reset scale when mouse leaves the dock area
const dock = document.querySelector('.dock');
dock.addEventListener('mouseleave', () => {
    dockIcons.forEach(icon => {
        icon.style.transform = `scale(1) translateY(0)`;
    });
});

// Relogio Mac
function updateClock() {
    const clockElement = document.getElementById('clock');
    const now = new Date();

    // Opções para formatar como o macOS (ex: Mon Apr 13 6:45 PM)
    const options = { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true 
    };

    // Formata a data em inglês e remove vírgulas extras
    let formattedDate = now.toLocaleString('en-US', options).replace(/,/g, '');
    
    clockElement.textContent = formattedDate;
}

// Atualiza o relógio a cada segundo para precisão (ou 60000 para cada minuto)
setInterval(updateClock, 1000);

// Chama a função imediatamente para não esperar 1 segundo ao carregar a página
updateClock();

function openWindow(id) {
    const win = document.getElementById(`window-${id}`);
    if (win) {
        win.style.display = 'flex';
        // Traz a janela para frente
        win.style.zIndex = '1000';
    }
}

function closeWindow(id) {
    const win = document.getElementById(`window-${id}`);
    if (win) {
        win.style.display = 'none';
    }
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

// Posicionamento inicial das pastas à direita
window.addEventListener('load', () => {
    const icons = document.querySelectorAll('.icon-group');
    icons.forEach((icon, index) => {
        icon.style.right = '20px';
        icon.style.top = (index * 100 + 40) + 'px';
        icon.style.left = 'auto'; 
    });
});

// calculator logic
let currentInput = "0";
let previousInput = "";
let operation = null;

function updateDisplay() {
    document.getElementById("calc-display").innerText = currentInput;
}

function appendNum(num) {
    if (currentInput === "0" && num !== ".") {
        currentInput = num;
    } else {
        currentInput += num;
    }

    updateDisplay();
}

function clearDisplay() {
    currentInput = "0";
    previousInput = "";
    operation = null;
    updateDisplay();
}

function toggleSign() {
    currentInput = (parseFloat(currentInput) * -1).toString();
    updateDisplay();
}

function appendOp(op) {
    previousInput = currentInput;
    operation = op;
    currentInput = "0";
}

function percent() {
    currentInput = (parseFloat(currentInput) / 100).toString();
    updateDisplay();
}

function calculate() {
    let result;

    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(curr)) return;

    switch (operation) {
        case "+":
            result = prev + curr;
            break;

        case "-":
            result = prev - curr;
            break;

        case "*":
            result = prev * curr;
            break;

        case "/":
            result = prev / curr;
            break;

        default:
            return;
    }

    currentInput = result.toString();
    previousInput = "";
    operation = null;
    updateDisplay();
}