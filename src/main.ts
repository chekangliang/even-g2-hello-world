import './style.css'
import { bootGlasses, next, teardown } from './glasses'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>Hello Even — G2 Demo</h1>
    <div class="card">
      <button id="start" type="button">Start G2</button>
      <button id="next" type="button">Next Message</button>
      <button id="stop" type="button">Stop</button>
    </div>
    <p class="status">
      Tap temple on G2 glasses to cycle messages.<br>
      Or use the buttons above from your phone.
    </p>
  </div>
`

let isRunning = false;

const startBtn = document.querySelector<HTMLButtonElement>('#start')!;
const nextBtn = document.querySelector<HTMLButtonElement>('#next')!;
const stopBtn = document.querySelector<HTMLButtonElement>('#stop')!;
const status = document.querySelector<HTMLParagraphElement>('.status')!;

startBtn.addEventListener('click', async () => {
  if (isRunning) return;
  
  try {
    status.textContent = 'Booting G2...';
    await bootGlasses();
    isRunning = true;
    status.textContent = 'G2 running! Tap temple or click Next.';
    startBtn.disabled = true;
    nextBtn.disabled = false;
    stopBtn.disabled = false;
  } catch (err) {
    status.textContent = `Error: ${err}`;
  }
});

nextBtn.addEventListener('click', async () => {
  if (!isRunning) return;
  
  try {
    await next();
    status.textContent = 'Message cycled.';
  } catch (err) {
    status.textContent = `Error: ${err}`;
  }
});

stopBtn.addEventListener('click', async () => {
  if (!isRunning) return;
  
  try {
    status.textContent = 'Shutting down...';
    await teardown();
    isRunning = false;
    status.textContent = 'G2 stopped.';
    startBtn.disabled = false;
    nextBtn.disabled = true;
    stopBtn.disabled = true;
  } catch (err) {
    status.textContent = `Error: ${err}`;
  }
});

// Initialize button states
nextBtn.disabled = true;
stopBtn.disabled = true;
