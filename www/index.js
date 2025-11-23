import init, { run } from './pkg/goofy.js';

async function main() {
    try {
        await init();
        run();
    } catch (error) {
        console.error('Failed to initialize WASM module:', error);
        document.getElementById('instructions').innerHTML = 
            '<h1>Error</h1><p>Failed to load game. Please check the browser console for details.</p>';
    }
}

main();

