# Phase 1: Hello World Cube with Movement - Detailed Implementation Guide

## Overview

Phase 1 establishes the foundation: getting a 3D cube rendering in the browser with keyboard-controlled movement. This proves the entire toolchain works and demonstrates Rust/WebAssembly capabilities.

## Goals

- ✅ Rust project configured with Bevy
- ✅ 3D cube renders in browser
- ✅ Keyboard input works (WASD/Arrow keys)
- ✅ Cube moves smoothly based on input
- ✅ WebAssembly compilation successful
- ✅ 60 FPS performance

## Step-by-Step Implementation

### Step 1: Project Setup

#### 1.1 Initialize Rust Project

```bash
cargo init --lib --name goofy
```

This creates:
- `Cargo.toml` - Project configuration
- `src/lib.rs` - Main library file
- `.gitignore` - Git ignore rules

#### 1.2 Configure Cargo.toml

Add Bevy dependencies with appropriate features:

```toml
[package]
name = "goofy"
version = "0.1.0"
edition = "2021"

[lib]
crate-type = ["cdylib", "rlib"]

[dependencies]
bevy = { version = "0.12", default-features = false, features = [
    "default",
    "bevy_asset",
    "bevy_render",
    "bevy_core",
    "bevy_app",
    "bevy_transform",
    "bevy_input",
    "bevy_pbr",
    "bevy_sprite",
    "bevy_window",
    "bevy_winit",
] }
wasm-bindgen = "0.2"
```

**Key Points**:
- `crate-type = ["cdylib", "rlib"]` - Required for WASM compilation
- `default-features = false` - Start minimal, add what we need
- Features listed are minimum for 3D rendering + input

#### 1.3 Create Web Directory Structure

```
www/
├── index.html
├── index.js
└── style.css
```

---

### Step 2: Bevy Application Setup

#### 2.1 Basic App Structure

In `src/lib.rs`, create a basic Bevy app:

```rust
use bevy::prelude::*;
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn run() {
    App::new()
        .add_plugins(DefaultPlugins.set(WindowPlugin {
            primary_window: Some(Window {
                canvas: Some("#canvas".into()),
                ..default()
            }),
            ..default()
        }))
        .add_systems(Startup, setup)
        .run();
}

fn setup(mut commands: Commands) {
    // Will add camera and cube here
}
```

**Key Points**:
- `#[wasm_bindgen]` - Exposes function to JavaScript
- `WindowPlugin` - Configures canvas element
- `DefaultPlugins` - Includes rendering, input, etc.

#### 2.2 Camera Setup

Add a 3D camera to view the scene:

```rust
fn setup(mut commands: Commands) {
    // Camera
    commands.spawn(Camera3dBundle {
        transform: Transform::from_xyz(5.0, 5.0, 5.0)
            .looking_at(Vec3::ZERO, Vec3::Y),
        ..default()
    });
}
```

**Camera Position**: `(5, 5, 5)` - Diagonal view
**Looking At**: Origin `(0, 0, 0)` - Where cube will be
**Up Vector**: `Vec3::Y` - Standard up direction

#### 2.3 Lighting Setup

Add a directional light so we can see the cube:

```rust
fn setup(mut commands: Commands) {
    // ... camera code ...
    
    // Light
    commands.spawn(DirectionalLightBundle {
        directional_light: DirectionalLight {
            illuminance: 3000.0,
            ..default()
        },
        transform: Transform::from_rotation(Quat::from_euler(
            EulerRot::XYZ,
            -0.5,
            -0.5,
            0.0,
        )),
        ..default()
    });
}
```

---

### Step 3: 3D Cube Rendering

#### 3.1 Spawn Cube

Add a cube mesh to the scene:

```rust
fn setup(mut commands: Commands, mut meshes: ResMut<Assets<Mesh>>, mut materials: ResMut<Assets<StandardMaterial>>) {
    // ... camera and light code ...
    
    // Cube
    commands.spawn(Mesh3d(
        meshes.add(Cuboid::new(1.0, 1.0, 1.0)),
        materials.add(Color::srgb(0.8, 0.2, 0.2)),
    ));
}
```

**Cube Size**: `1.0 x 1.0 x 1.0` units
**Color**: Red (`0.8, 0.2, 0.2` in sRGB)
**Position**: Defaults to origin `(0, 0, 0)`

#### 3.2 Add Transform Component

To move the cube, we need a Transform component:

```rust
commands.spawn((
    Mesh3d(
        meshes.add(Cuboid::new(1.0, 1.0, 1.0)),
        materials.add(Color::srgb(0.8, 0.2, 0.2)),
    ),
    Transform::from_xyz(0.0, 0.0, 0.0),
));
```

---

### Step 4: Input Handling

#### 4.1 Create Movement Component

Create a component to mark entities that can be moved:

```rust
#[derive(Component)]
struct Movable;
```

#### 4.2 Add Component to Cube

```rust
commands.spawn((
    Mesh3d(/* ... */),
    Transform::from_xyz(0.0, 0.0, 0.0),
    Movable, // Add this
));
```

#### 4.3 Create Input System

Create a system that reads keyboard input:

```rust
fn handle_input(
    keyboard_input: Res<ButtonInput<KeyCode>>,
    mut query: Query<&mut Transform, With<Movable>>,
    time: Res<Time>,
) {
    const SPEED: f32 = 5.0;
    let delta_time = time.delta_secs();
    
    for mut transform in query.iter_mut() {
        let mut direction = Vec3::ZERO;
        
        if keyboard_input.pressed(KeyCode::KeyW) || keyboard_input.pressed(KeyCode::ArrowUp) {
            direction.z -= 1.0;
        }
        if keyboard_input.pressed(KeyCode::KeyS) || keyboard_input.pressed(KeyCode::ArrowDown) {
            direction.z += 1.0;
        }
        if keyboard_input.pressed(KeyCode::KeyA) || keyboard_input.pressed(KeyCode::ArrowLeft) {
            direction.x -= 1.0;
        }
        if keyboard_input.pressed(KeyCode::KeyD) || keyboard_input.pressed(KeyCode::ArrowRight) {
            direction.x += 1.0;
        }
        
        if direction.length() > 0.0 {
            direction = direction.normalize();
            transform.translation += direction * SPEED * delta_time;
        }
    }
}
```

**Key Points**:
- `ButtonInput<KeyCode>` - Bevy's input resource
- `delta_time` - Frame-independent movement
- `SPEED` - Configurable movement speed
- Normalize direction for consistent speed in all directions

#### 4.4 Register System

Add the system to the app:

```rust
App::new()
    // ... plugins ...
    .add_systems(Startup, setup)
    .add_systems(Update, handle_input) // Add this
    .run();
```

---

### Step 5: Web Integration

#### 5.1 HTML File

Create `www/index.html`:

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>[RACING_GAME] Web Racer - Phase 1</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="container">
        <canvas id="canvas"></canvas>
        <div id="instructions">
            <h1>Phase 1: Moving Cube</h1>
            <p>Use WASD or Arrow Keys to move the cube</p>
        </div>
    </div>
    <script type="module" src="index.js"></script>
</body>
</html>
```

#### 5.2 JavaScript Loader

Create `www/index.js`:

```javascript
import init, { run } from './pkg/goofy.js';

async function main() {
    await init();
    run();
}

main().catch(console.error);
```

**Key Points**:
- `init()` - Initializes WASM module
- `run()` - Starts Bevy app
- Error handling for debugging

#### 5.3 CSS Styling

Create `www/style.css`:

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #1a1a1a;
    color: white;
    overflow: hidden;
}

#container {
    position: relative;
    width: 100vw;
    height: 100vh;
}

#canvas {
    display: block;
    width: 100%;
    height: 100%;
}

#instructions {
    position: absolute;
    top: 20px;
    left: 20px;
    background: rgba(0, 0, 0, 0.7);
    padding: 20px;
    border-radius: 8px;
}

#instructions h1 {
    margin-bottom: 10px;
}

#instructions p {
    font-size: 14px;
}
```

---

### Step 6: Build & Test

#### 6.1 Build WASM

```bash
wasm-pack build --target web --out-dir www/pkg
```

This creates:
- `www/pkg/goofy.js` - JavaScript bindings
- `www/pkg/goofy_bg.wasm` - WebAssembly binary
- `www/pkg/goofy.d.ts` - TypeScript definitions

#### 6.2 Serve Locally

```bash
cd www
python -m http.server 8000
```

Or use any static file server.

#### 6.3 Test in Browser

Open `http://localhost:8000` in a browser with WebGPU support.

---

## Troubleshooting

### Common Issues

1. **Canvas not found**
   - Ensure HTML has `<canvas id="canvas">`
   - Check canvas selector in WindowPlugin

2. **WASM not loading**
   - Check browser console for errors
   - Ensure server is running (not file://)
   - Check CORS headers

3. **Input not working**
   - Ensure canvas has focus
   - Check browser console for errors
   - Verify KeyCode values match browser

4. **Performance issues**
   - Check browser dev tools performance tab
   - Ensure WebGPU is enabled
   - Check for console warnings

5. **Build errors**
   - Run `cargo clean` and rebuild
   - Check Rust version (1.70+)
   - Verify all dependencies compile

### Debugging Tips

- Use `console.log` in JavaScript for JS-side debugging
- Use `println!` or `dbg!` in Rust (will appear in console)
- Browser DevTools → Performance tab for profiling
- Browser DevTools → Network tab to check WASM loading

---

## Success Criteria Checklist

- [ ] Project compiles without errors
- [ ] WASM builds successfully
- [ ] Cube renders in browser
- [ ] Camera positioned correctly
- [ ] Lighting visible on cube
- [ ] WASD keys move cube
- [ ] Arrow keys move cube
- [ ] Movement is smooth (60 FPS)
- [ ] No console errors
- [ ] Works in Chrome/Edge
- [ ] Works in Firefox
- [ ] Works in Safari (if available)

---

## Next Steps (Phase 2)

Once Phase 1 is complete:

1. Add rotation to cube movement
2. Add multiple cubes
3. Add basic collision detection
4. Prepare for 3D model loading

---

## Code Organization

### File Structure

```
src/
└── lib.rs          # All code in one file for Phase 1

plan/
└── phase1.md       # This file

www/
├── index.html
├── index.js
├── style.css
└── pkg/            # Generated by wasm-pack
    ├── goofy.js
    ├── goofy_bg.wasm
    └── ...
```

### Code Style

- Use clear variable names
- Add comments for complex logic
- Keep functions focused and small
- Follow Rust naming conventions

---

## Performance Notes

- Target: 60 FPS
- Frame time: < 16.67ms per frame
- WASM binary size: Monitor but don't optimize yet
- Memory: Should be minimal for Phase 1

---

## Resources

- [Bevy Book](https://bevyengine.org/learn/book/introduction/)
- [Bevy Examples](https://github.com/bevyengine/bevy/tree/main/examples)
- [wasm-pack Guide](https://rustwasm.github.io/wasm-pack/)
- [WebGPU Spec](https://www.w3.org/TR/webgpu/)

