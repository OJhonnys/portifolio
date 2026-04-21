function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();

    // O .replace(/,/g, "") remove todas as vírgulas da string gerada
    clock.innerText = now.toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true // Garante o formato AM/PM
    }).replace(/,/g, "  "); // Substitui as vírgulas por espaços"); 
}

setInterval(updateClock, 1000);
updateClock();