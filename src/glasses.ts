import {
  waitForEvenAppBridge,
  type EvenAppBridge,
  type TextContainerProperty,
} from "@evenrealities/even_hub_sdk";

const GREETINGS = [
  "Hello, Che 👋",
  "G2 online. Tap temple to cycle.",
  "Welcome to Even Hub."
];

let currentIndex = 0;
let bridge: EvenAppBridge | null = null;
let unsubscribe: (() => void) | null = null;

const TEXT_CONTAINER_ID = 1;
const CONTAINER_NAME = "hello-text";

export async function bootGlasses() {
  // Wait for bridge to be ready
  bridge = await waitForEvenAppBridge();
  
  // Create the startup container with one text container
  const textContainer = {
    xPosition: 100,
    yPosition: 100,
    width: 400,
    height: 100,
    containerID: TEXT_CONTAINER_ID,
    containerName: CONTAINER_NAME,
    content: GREETINGS[currentIndex],
    isEventCapture: 1, // This container captures events
  } as TextContainerProperty;
  
  const result = await bridge.createStartUpPageContainer({
    containerTotalNum: 1,
    textObject: [textContainer],
  } as any);
  
  if (result !== 0) {
    throw new Error(`Failed to create container: ${result}`);
  }
  
  // Listen for EvenHub events (temple taps, etc.)
  unsubscribe = bridge.onEvenHubEvent((event) => {
    // When user taps temple or interacts with glasses
    if (event.textEvent || event.listEvent || event.sysEvent) {
      next();
    }
  });
}

export async function next() {
  if (!bridge) return;
  
  currentIndex = (currentIndex + 1) % GREETINGS.length;
  await render();
}

async function render() {
  if (!bridge) return;
  
  await bridge.textContainerUpgrade({
    containerID: TEXT_CONTAINER_ID,
    containerName: CONTAINER_NAME,
    contentOffset: 0,
    contentLength: GREETINGS[currentIndex].length,
    content: GREETINGS[currentIndex],
  } as any);
}

export async function teardown() {
  if (unsubscribe) {
    unsubscribe();
    unsubscribe = null;
  }
  
  if (bridge) {
    await bridge.shutDownPageContainer(0);
    bridge = null;
  }
}
