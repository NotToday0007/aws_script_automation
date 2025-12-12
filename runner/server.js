// // server.js
// import express from 'express';
// import { spawn } from 'node:child_process';
// import path from 'path';
// import { fileURLToPath } from 'url';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();
// const PORT = 3000;

// // Run Playwright tests in a completely isolated process
// app.get('/run', (req, res) => {
//   console.log("⚡ Test run triggered");

//   // spawn a new process, no imports from @playwright/test here
// const testProcess = spawn('npx', ['playwright', 'test', '--config=playwright.config.js'], {
//     cwd: path.join(__dirname, '..'), // project root
//     shell: true
// });

//   res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
//   res.write('<pre style="white-space: pre-wrap; font-family: monospace;">');

//   testProcess.stdout.on('data', (data) => {
//     res.write(data.toString());
//   });

//   testProcess.stderr.on('data', (data) => {
//     res.write(`<span style="color:red;">${data.toString()}</span>`);
//   });

//   testProcess.on('close', (code) => {
//     res.write(`\n\nTest finished with code ${code}</pre>`);
//     res.end();
//     console.log(`Playwright exited with code ${code}`);
//   });
// });

// // Frontend to trigger tests
// app.get('/', (req, res) => {
//   res.send(`
//     <html>
//       <body style="font-family: Arial; padding: 20px;">
//         <h2>🔥 Playwright Test Runner</h2>
//         <button onclick="runTest()" style="padding:10px 20px; font-size:18px;">Run Test</button>
//         <div id="output" style="margin-top:20px;"></div>

//         <script>
//           async function runTest() {
//             const output = document.getElementById("output");
//             output.innerHTML = "Running tests... ⏳";

//             const response = await fetch('/run');
//             const reader = response.body.getReader();
//             const decoder = new TextDecoder();
//             output.innerHTML = '';

//             while(true) {
//               const { value, done } = await reader.read();
//               if(done) break;
//               output.innerHTML += decoder.decode(value);
//               window.scrollTo(0, document.body.scrollHeight); // auto scroll
//             }
//           }
//         </script>
//       </body>
//     </html>
//   `);
// });

// app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
import express from 'express';
import { spawn } from 'node:child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static noVNC client
app.use('/novnc', express.static(path.join(__dirname, '../novnc')));

app.get('/run', (req, res) => {
  console.log("⚡ Test run triggered");

  const testProcess = spawn('npx', ['playwright', 'test', '--config=playwright.config.js'], {
    cwd: path.join(__dirname),
    shell: true
  });

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.write('<pre style="white-space: pre-wrap; font-family: monospace;">');

  testProcess.stdout.on('data', (data) => res.write(data.toString()));
  testProcess.stderr.on('data', (data) => res.write(`<span style="color:red;">${data.toString()}</span>`));

  testProcess.on('close', (code) => {
    res.write(`\n\nTest finished with code ${code}</pre>`);
    res.end();
    console.log(`Playwright exited with code ${code}`);
  });
});

app.get('/', (req, res) => {
  // Optional: redirect to noVNC client
  res.send(`
    <html>
      <body>
        <h2>Live Chrome GUI</h2>
        <iframe src="/novnc/vnc.html?host=localhost&port=6080" width="1280" height="720"></iframe>
      </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
