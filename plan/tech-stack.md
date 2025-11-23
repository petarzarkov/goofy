# Technical Stack & Architecture Decisions

## Core Technologies

### Rust Programming Language

**Why Rust?**
- Zero-cost abstractions for maximum performance
- Memory safety without garbage collection (critical for 60 FPS)
- Excellent WebAssembly support
- Strong ecosystem for game development
- Ownership system prevents common bugs

**Key Concepts Needed**:
- Ownership and borrowing
- Lifetimes
- Traits and generics
- Pattern matching
- Error handling with Result/Option

---

### Bevy Game Engine

**What is Bevy?**
A modern, data-driven game engine built entirely in Rust.

**Why Bevy for this project?**

1. **Built-in WebGPU/wgpu Support**
   - Bevy uses wgpu internally, which translates to WebGPU in browsers
   - Write rendering code once, runs everywhere
   - Modern graphics API access

2. **ECS Architecture**
   - Entity Component System is perfect for game development
   - Data-oriented design = CPU cache friendly
   - Parallel system execution
   - Scales to thousands of entities

3. **WebAssembly First-Class Support**
   - Bevy is designed with web targets in mind
   - No special workarounds needed
   - Compiles cleanly to WASM

4. **Plugin Ecosystem**
   - `bevy_rapier3d` for physics
   - Many community plugins available
   - Easy to extend

5. **Modern Rust Patterns**
   - Uses latest Rust features
   - Type-safe and performant
   - Excellent documentation

**Bevy Version**: 0.12 (latest stable as of project start)

---

### wgpu (WebGPU)

**What is wgpu?**
A cross-platform graphics API that provides a safe, modern interface to GPU hardware.

**Why not WebGL?**
- WebGL is based on OpenGL ES 2.0 (old standard)
- High CPU overhead
- Limited modern features
- WebGPU is the future standard

**Why wgpu?**
- Modern graphics API (Vulkan/DirectX 12/Metal)
- Low CPU overhead
- Access to compute shaders
- Better performance characteristics
- Future-proof

**How it works**:
- Desktop: Uses Vulkan (Linux/Windows) or Metal (macOS)
- Web: Translates to WebGPU API
- Same code, different backends

---

### rapier Physics Engine

**What is rapier?**
A fast, deterministic physics engine written entirely in Rust.

**Why rapier?**
- **Performance**: Written in Rust, incredibly fast
- **Deterministic**: Same simulation every time (important for networking later)
- **Rust-native**: No FFI overhead
- **Feature-rich**: Rigid bodies, joints, collision detection, etc.
- **Bevy Integration**: `bevy_rapier3d` plugin available

**Why not JavaScript physics?**
- JavaScript garbage collection causes stuttering
- Racing games need consistent frame times
- Complex physics calculations are CPU-intensive
- JavaScript is too slow for real-time physics

**Use Cases in This Project**:
- Car physics (suspension, tire friction)
- Collision detection (guardrails, obstacles)
- Destructible objects
- Particle physics

---

### WebAssembly (WASM)

**What is WebAssembly?**
A binary instruction format for a stack-based virtual machine. Designed as a portable compilation target for high-level languages.

**Why WebAssembly?**
- Near-native performance in browsers
- Can use languages other than JavaScript
- Direct access to browser APIs
- Smaller binary sizes than alternatives
- Supported by all modern browsers

**Build Tool**: `wasm-pack`
- Official Rust tool for compiling to WASM
- Generates JavaScript bindings automatically
- Handles optimization and bundling

---

## Architecture: Entity Component System (ECS)

### What is ECS?

A programming paradigm that separates data (components) from behavior (systems).

**Traditional OOP**:
```rust
struct Car {
    position: Vec3,
    velocity: Vec3,
    update() { ... }
}
```

**ECS Approach**:
```rust
// Components (data)
struct Position(Vec3);
struct Velocity(Vec3);

// System (behavior)
fn move_car(mut query: Query<(&mut Position, &Velocity)>) {
    for (mut pos, vel) in query.iter_mut() {
        pos.0 += vel.0;
    }
}
```

### Why ECS?

1. **Performance**
   - Data stored contiguously in memory
   - CPU cache-friendly
   - Parallel processing easy

2. **Flexibility**
   - Mix and match components
   - No inheritance hierarchies
   - Easy to add/remove features

3. **Scalability**
   - Process thousands of entities efficiently
   - Systems run in parallel
   - No performance degradation with many objects

### Bevy's ECS

**Entities**: Unique identifiers (just an ID)
**Components**: Data attached to entities
**Systems**: Functions that operate on components
**Resources**: Global state (like Input, Time)

**Example**:
```rust
// Spawn an entity with components
commands.spawn((
    Mesh3d(/* ... */),
    Transform::from_xyz(0.0, 0.0, 0.0),
    Velocity(Vec3::new(1.0, 0.0, 0.0)),
));

// System that processes entities with both Transform and Velocity
fn move_system(mut query: Query<(&mut Transform, &Velocity)>) {
    for (mut transform, velocity) in query.iter_mut() {
        transform.translation += velocity.0;
    }
}
```

---

## Build & Deployment

### Development Workflow

1. **Write Rust code** in `src/lib.rs`
2. **Build WASM**: `wasm-pack build --target web`
3. **Serve locally**: `python -m http.server` (or similar)
4. **Test in browser**: Open `index.html`

### Build Tools

- **Cargo**: Rust package manager and build system
- **wasm-pack**: Compiles Rust to WebAssembly
- **wasm-bindgen**: Generates JavaScript bindings

### Web Hosting

- **Static files**: HTML, CSS, JS, WASM binary
- **No server required**: Can be hosted on GitHub Pages, Netlify, etc.
- **CORS**: Must be served over HTTP (not file://)

---

## Performance Considerations

### Target Performance

- **60 FPS**: Consistent frame rate
- **Low latency**: Input response < 16ms
- **Small binary**: WASM file should be reasonable size

### Optimization Strategies

1. **Data-Oriented Design**: ECS helps with this
2. **Parallel Systems**: Bevy runs systems in parallel
3. **Asset Optimization**: Compress textures, optimize models
4. **WASM Optimization**: Use `wasm-opt` for binary size
5. **Profiling**: Use browser dev tools to find bottlenecks

### Why Rust Helps

- No garbage collection pauses
- Zero-cost abstractions
- Predictable performance
- Direct memory control

---

## Browser Compatibility

### Required Features

- **WebGPU**: Required for rendering
- **WebAssembly**: Required for running Rust code
- **ES6 Modules**: Required for module loading

### Browser Support

- **Chrome/Edge**: Full support (Chromium 113+)
- **Firefox**: Full support (Firefox 110+)
- **Safari**: Full support (Safari 16.4+)

### Fallback Strategy

- WebGPU is required - no fallback to WebGL
- Check for WebGPU support before loading
- Show error message if not supported

---

## File Structure Rationale

```
goofy/
├── src/          # Rust source code
├── assets/       # Game assets (models, textures)
├── www/          # Web files (HTML, JS, CSS)
├── plan/         # Documentation
└── Cargo.toml    # Rust dependencies
```

**Why this structure?**
- Separates Rust code from web files
- Assets can be loaded at runtime
- Clear separation of concerns
- Standard Rust project layout

---

## Dependencies Rationale

### Core Dependencies

- **bevy**: Game engine
- **wasm-bindgen**: WebAssembly bindings

### Feature Flags

Bevy uses feature flags to control what's included:
- Only include what we need
- Reduces binary size
- Faster compilation

### Future Dependencies

- **bevy_rapier3d**: Physics (Phase 3)
- **bevy_asset**: Asset loading (Phase 2)
- Additional plugins as needed

---

## Development Tools

### Recommended Tools

- **rust-analyzer**: IDE support for Rust
- **cargo-watch**: Auto-rebuild on changes
- **wasm-pack**: Build tool
- **Browser DevTools**: Debugging and profiling

### Testing Strategy

- Test in multiple browsers
- Profile performance regularly
- Test on different hardware
- Monitor WASM binary size

---

## Summary

This tech stack was chosen specifically to solve the three main challenges:

1. **60 FPS**: Rust + Bevy + WebGPU = high performance
2. **Complex Physics**: rapier = fast, deterministic physics
3. **Heavy Rendering**: wgpu = modern GPU access

Together, these technologies enable building a high-performance 3D racing game that runs smoothly in web browsers without plugins.

