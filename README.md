# [RACING_GAME] Web Racer

A spiritual successor to [RACING_GAME] built for the web using Rust, Bevy engine, and WebAssembly.

## Project Status

**Phase 1: Hello World Cube with Movement** ✅ Complete

This phase demonstrates:

- 3D rendering in browser using Rust + Bevy + WebGPU
- Keyboard input handling (WASD/Arrow keys)
- Smooth movement system
- WebAssembly compilation and integration

## Prerequisites

### Required Software

1. **Rust** (1.70 or later)

   - Install from [rustup.rs](https://rustup.rs/)
   - Verify: `rustc --version`

2. **wasm-pack**

   - Install: `cargo install wasm-pack`
   - Verify: `wasm-pack --version`

3. **Web Browser with WebGPU Support**
   - Chrome/Edge 113+ (Chromium-based)
   - Firefox 110+
   - Safari 16.4+

### Optional Tools

- **Python 3** (for local web server)
- **Node.js** (alternative web server)
- **Git** (for version control)

## Project Structure

```
goofy/
├── plan/                    # Project documentation
│   ├── roadmap.md          # Complete development roadmap
│   ├── tech-stack.md       # Technical decisions
│   └── phase1.md           # Phase 1 implementation guide
├── src/                     # Rust source code
│   └── lib.rs              # Main Bevy application
├── www/                     # Web hosting files
│   ├── index.html          # HTML page
│   ├── index.js            # WASM loader
│   ├── style.css           # Styling
│   └── pkg/                # Generated WASM files (after build)
├── Cargo.toml              # Rust dependencies
└── README.md               # This file
```

## Setup Instructions

### 1. Clone/Download the Project

```bash
cd /path/to/goofy
```

### 2. Build WebAssembly Module

```bash
wasm-pack build --target web --out-dir www/pkg
```

This command:

- Compiles Rust code to WebAssembly
- Generates JavaScript bindings
- Outputs files to `www/pkg/`

**First build may take 5-10 minutes** (Bevy is a large dependency)

### 3. Start Local Web Server

You must serve the files via HTTP (not `file://`) due to CORS restrictions.

**Option A: Python**

```bash
cd www
python -m http.server 8000
```

**Note**: If you get "Address already in use" error, either:

- Kill the process using port 8000: `lsof -ti:8000 | xargs kill`
- Use a different port: `python -m http.server 8001`

**Option B: Node.js (http-server)**

```bash
npm install -g http-server
cd www
http-server -p 8000
```

**Option C: PHP**

```bash
cd www
php -S localhost:8000
```

### 4. Open in Browser

Navigate to: `http://localhost:8000`

You should see:

- A red 3D cube in the center
- Instructions overlay in the top-left
- Camera positioned at an angle viewing the cube

### 5. Test Controls

- **W** or **↑** - Move cube forward (away from camera)
- **S** or **↓** - Move cube backward (toward camera)
- **A** or **←** - Move cube left
- **D** or **→** - Move cube right

## Development Workflow

### Making Changes

1. Edit Rust code in `src/lib.rs`
2. Rebuild: `wasm-pack build --target web --out-dir www/pkg`
3. Refresh browser (no need to restart server)

### Debugging

**Browser Console:**

- Open DevTools (F12)
- Check Console tab for errors
- Check Network tab to verify WASM loading

**Rust Debugging:**

- Use `println!()` or `dbg!()` - output appears in browser console
- Use `console.log()` in JavaScript for JS-side debugging

**Performance:**

- Use Browser DevTools → Performance tab
- Target: 60 FPS (16.67ms per frame)

## Build Commands

### Development Build

**Option 1: Using build script (recommended)**

```bash
./build.sh
```

**Option 2: Direct command**

```bash
RUSTFLAGS='--cfg getrandom_backend="js"' wasm-pack build --target web --out-dir www/pkg
```

**Option 3: Standard command (may fail with getrandom error)**

```bash
wasm-pack build --target web --out-dir www/pkg
```

### Release Build (Optimized)

```bash
wasm-pack build --target web --out-dir www/pkg --release
```

Release builds are:

- Smaller binary size
- Faster execution
- Slower compilation

### Clean Build

```bash
cargo clean
wasm-pack build --target web --out-dir www/pkg
```

## Troubleshooting

### Canvas Not Found Error

**Error**: `Canvas element with id 'canvas' not found`

**Solution**: Ensure `index.html` has `<canvas id="canvas"></canvas>`

### WASM Not Loading

**Symptoms**: Blank page, console errors

**Solutions**:

1. Ensure web server is running (not opening `file://`)
2. Check browser console for specific errors
3. Verify `www/pkg/goofy.js` and `www/pkg/goofy_bg.wasm` exist
4. Check CORS headers (should work with local server)

### Input Not Working

**Symptoms**: Cube doesn't move when pressing keys

**Solutions**:

1. Click on canvas to give it focus
2. Check browser console for errors
3. Verify WebGPU is supported (check `navigator.gpu` in console)

### Build Errors

**Common Issues**:

1. **getrandom WASM compilation error**

   **Error**: `The wasm32-unknown-unknown targets are not supported by default; you may need to enable the "wasm_js" configuration flag`

   **Solution**: This is a known issue with Bevy 0.12 and getrandom 0.3. The `.cargo/config.toml` file should handle this automatically. If it doesn't work, try:

   ```bash
   RUSTFLAGS='--cfg getrandom_backend="js"' wasm-pack build --target web --out-dir www/pkg
   ```

   Or use the provided build script:

   ```bash
   ./build.sh
   ```

2. **Rust version too old**

   ```bash
   rustup update
   ```

3. **wasm-pack not installed**

   ```bash
   cargo install wasm-pack
   ```

4. **Dependency compilation errors**
   ```bash
   cargo clean
   wasm-pack build --target web --out-dir www/pkg
   ```

### Performance Issues

**Symptoms**: Low FPS, stuttering

**Solutions**:

1. Use release build: `--release` flag
2. Check browser DevTools Performance tab
3. Ensure WebGPU is enabled (not WebGL fallback)
4. Close other browser tabs/applications

## Browser Compatibility

### Supported Browsers

- ✅ Chrome 113+ (Desktop)
- ✅ Edge 113+ (Desktop)
- ✅ Firefox 110+ (Desktop)
- ✅ Safari 16.4+ (Desktop)

### Checking WebGPU Support

Open browser console and run:

```javascript
if (navigator.gpu) {
  console.log("WebGPU supported!");
} else {
  console.log("WebGPU not supported");
}
```

### Enabling WebGPU (if disabled)

**Chrome/Edge:**

- Navigate to `chrome://flags` or `edge://flags`
- Search for "WebGPU"
- Enable "Unsafe WebGPU"

**Firefox:**

- Navigate to `about:config`
- Set `dom.webgpu.enabled` to `true`

## Next Steps

See `plan/roadmap.md` for complete development roadmap:

- **Phase 2**: Asset Pipeline (3D model loading)
- **Phase 3**: Physics Integration (rapier, car physics)
- **Phase 4**: [RACING_GAME] Aesthetic (shaders, lighting)

## Resources

### Documentation

- [Bevy Book](https://bevyengine.org/learn/book/introduction/)
- [Bevy Examples](https://github.com/bevyengine/bevy/tree/main/examples)
- [wasm-pack Guide](https://rustwasm.github.io/wasm-pack/)
- [WebGPU Spec](https://www.w3.org/TR/webgpu/)

### Learning

- [The Rust Book](https://doc.rust-lang.org/book/)
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/)

## License

[Add your license here]

## Contributing

[Add contribution guidelines if applicable]
