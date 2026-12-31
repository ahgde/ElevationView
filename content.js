const cache = new Map();
let currentPanoId = null;
let elevationText = "";

function render() {
    let element = document.getElementById("elevation");
    if (!currentPanoId) {element?.remove(); return;}
    const row = document.querySelector(".b4tYeb .PP8x0b")
        || document.querySelector(".xaIjWd .W0fu2b")
        || document.querySelector(".xaIjWd");
    if (!row) {return;}
    if (!element) {
        element = document.createElement("span");
        element.id = "elevation";
        element.style.cssText = `
            order: 1;
            display: inline-block;
            white-space: nowrap;
            margin-left: 12px;
            font: 12px "Google Sans";
            color: rgb(171, 171, 171);`;
    }
    if (element.parentElement !== row) {
        if (!row.matches(".xaIjWd")) {
            Object.assign(row.style, {display: "flex", flexDirection: "row", flexWrap: "nowrap", alignItems: "baseline"});
        }
        element.style.marginLeft = row.matches(".xaIjWd") ? "0" : "8px";
        row.appendChild(element);
    }
    if (element.textContent !== elevationText) {element.textContent = elevationText;}
}

async function loadElevation(panoid, url) {
    let text = cache.get(panoid);
    if (!text) {
        try {
            const elevation = await window.elevation.getElevation(url);
            text = `${elevation.toFixed(1)}m`;
            cache.set(panoid, text);
        } catch (error) {
            elevationText = "";
        }
    }
    if (panoid !== currentPanoId) {return;}
    elevationText = text;
    render();
}

function update() {
    const url = window.location.href;
    const panoid = window.elevation.getPanoId(url)?.panoid ?? null;
    if (panoid !== currentPanoId) {
        currentPanoId = panoid;
        if (panoid) {loadElevation(panoid, url);}
    }
    render();
}

update();
new MutationObserver(update).observe(document.body, {childList: true, subtree: true});
setInterval(update, 500);