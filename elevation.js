function getPanoId(url) {
    const m = url.match(/!1s([^]+?)!2e(\d+)/);
    return m && { panoid: m[1], type: m[2]==="0" ? 2 : 10 }; // type 2 would be official coverage and type 10 would be unofficial
}

async function sendRequest(panoid, type) {
    const pb = `!1m4!1smaps_sv.tactile!11m2!2m1!1b1!2m2!1sen!2sin!3m3!1m2!1e${type}!2s${panoid}!4m61!1e1!1e2!1e3!1e4!1e5!1e6!1e8!1e12!1e17!2m1!1e1!4m1!1i48!5m1!1e1!5m1!1e2!6m1!1e1!6m1!1e2!9m36!1m3!1e2!2b1!3e2!1m3!1e2!2b0!3e3!1m3!1e3!2b1!3e2!1m3!1e3!2b0!3e3!1m3!1e8!2b0!3e3!1m3!1e1!2b0!3e3!1m3!1e4!2b0!3e3!1m3!1e10!2b1!3e2!1m3!1e10!2b0!3e3!11m2!3m1!4b1`;
    const params = new URLSearchParams({ authuser:"0", hl: "en", gl: "en", pb: pb })
    const response = await fetch(`https://www.google.com/maps/photometa/v1?${params}`);
    if (!response.ok) {throw new Error(`Error: ${response.status}`);}
    const data = JSON.parse((await response.text()).slice(4));
    return data;
}

async function getElevation(url) {
    const panoid = getPanoId(url);
    if (!panoid) { return null; }
    const response = await sendRequest(panoid.panoid, panoid.type);
    const elevation = response[1][0][5][0][1][1][0];
    return elevation;
}

window.elevation = {getPanoId, sendRequest, getElevation};