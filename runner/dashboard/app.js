const buttons = document.querySelectorAll('.run-btn');
const consoleEl = document.getElementById('console');


buttons.forEach(btn => {
btn.addEventListener('click', () => {
const file = btn.dataset.file;


// Open the noVNC client in a new tab (served at /vnc/vnc.html)
// Append query to auto-connect using websocket path
const vncUrl = `/vnc/vnc.html?autoconnect=true&path=/websockify`;
window.open(vncUrl, '_blank');


// Connect to SSE to run the test and stream output
const url = `/api/run?file=${encodeURIComponent(file)}`;
const evt = new EventSource(url);


consoleEl.textContent = '';
evt.onmessage = e => {
try {
const obj = JSON.parse(e.data);
if (obj.type === 'stdout' || obj.type === 'stderr') {
consoleEl.textContent += obj.text;
} else if (obj.type === 'exit') {
consoleEl.textContent += `\n--- Test finished (code ${obj.code}) ---\n`;
evt.close();
}
} catch (err) {
consoleEl.textContent += e.data + '\n';
}
};


evt.onerror = () => {
consoleEl.textContent += '\n--- connection closed ---\n';
evt.close();
};
});
});