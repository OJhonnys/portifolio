function openApp(appName) {
    fetch(`components/${appName}.html`)
        .then(response => response.text())
        .then(data => {
            document.getElementById("windows-layer").innerHTML += data;
            enableDrag();
        });
}