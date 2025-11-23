# [RACING_GAME] Web Racer - Complete Development Roadmap

## Overview

This document outlines the complete development roadmap for building a spiritual successor to [RACING_GAME] for the web using Rust, Bevy engine, and WebAssembly.

## Development Phases

### Phase 1: Hello World Cube with Movement ✅ (Current)

**Goal**: Get a 3D object rendered in a browser using Rust with basic movement controls.

**Deliverables**:
- Rust project configured with Bevy
- 3D cube rendering in browser
- Keyboard input handling (WASD/Arrow keys)
- Smooth movement system
- WebAssembly compilation working

**Success Criteria**:
- Cube renders at 60 FPS
- Input responds immediately
- No console errors
- Build process is documented and repeatable

---

### Phase 2: Asset Pipeline

**Goal**: Load and display 3D models (car and track segments) in the game.

**Tasks**:
1. Learn Blender basics or acquire low-poly 3D assets
2. Export models in `.gltf` or `.glb` format
3. Set up Bevy asset loading system
4. Implement asynchronous asset loading over network
5. Display car model in scene
6. Display track segment model
7. Implement basic camera follow system

**Key Technologies**:
- Blender (or alternative 3D modeling tool)
- GLTF/GLB format
- Bevy Asset Server
- Async asset loading

**Success Criteria**:
- Car model loads and displays correctly
- Track segment loads and displays correctly
- Assets load asynchronously without blocking
- Camera can follow the car

---

### Phase 3: Physics Integration (The "Arcade Feel")

**Goal**: Implement arcade-style car physics that feel responsive and fun, not realistic.

**Tasks**:
1. Integrate `bevy_rapier3d` plugin
2. Convert car model to RigidBody with Collider
3. Implement basic force application to wheels
4. Create suspension system (raycast vehicle)
5. Implement tire friction curves
6. Add collision detection with guardrails
7. Tune physics parameters for arcade feel:
   - Friction values
   - Suspension stiffness
   - Center of mass
   - Damping
   - Max speed/acceleration

**Key Technologies**:
- `bevy_rapier3d` plugin
- Raycast vehicle controller
- Custom physics tuning

**Success Criteria**:
- Car responds to input immediately
- Car feels "snappy" and responsive
- Car doesn't slide uncontrollably
- Collision detection works with environment
- Physics feel fun, not realistic

**Challenges**:
- This is the hardest part of game design
- Will require weeks of tuning
- Need to balance between too slippery and too grippy
- Reference: "raycast vehicle suspension" tutorials

---

### Phase 4: The "[RACING_GAME]" Aesthetic (Shaders & Visual Effects)

**Goal**: Make the game look like [RACING_GAME] with night racing atmosphere.

**Tasks**:
1. Learn WGSL (WebGPU Shading Language)
2. Implement custom shaders for:
   - Wet road surface reflections
   - Point lights for street lamps
   - Bloom effects for neon signs
   - Motion blur
   - Dynamic lighting
3. Create night-time environment
4. Add particle effects:
   - Exhaust smoke
   - Tire smoke
   - Sparks from collisions
5. Implement post-processing effects:
   - Bloom
   - Color grading
   - Depth of field (optional)

**Key Technologies**:
- WGSL shaders
- Bevy Material system
- Post-processing pipelines
- Particle systems

**Success Criteria**:
- Road looks wet and reflective
- Neon signs glow with bloom
- Street lamps provide dynamic lighting
- Overall aesthetic matches [RACING_GAME] feel
- Performance remains at 60 FPS

---

### Phase 5: Gameplay Systems

**Goal**: Add core racing game mechanics.

**Tasks**:
1. Implement race track system
2. Add checkpoint/waypoint system
3. Create AI traffic (simple)
4. Implement race timer
5. Add basic UI (speedometer, timer)
6. Create multiple track segments
7. Implement basic game states (menu, racing, results)

**Success Criteria**:
- Player can complete a lap
- Timer tracks race time
- Basic UI displays relevant info
- Game has clear start/end states

---

### Phase 6: Polish & Optimization

**Goal**: Optimize performance and polish the experience.

**Tasks**:
1. Profile and optimize rendering
2. Optimize physics calculations
3. Reduce WASM binary size
4. Add sound effects
5. Add background music
6. Improve UI/UX
7. Add settings menu
8. Implement save system (optional)

**Success Criteria**:
- Consistent 60 FPS on target hardware
- WASM binary under reasonable size limit
- Game feels polished and complete
- All systems work together smoothly

---

## Technical Milestones

### Milestone 1: Proof of Concept ✅
- Rust + Bevy + WebAssembly working
- 3D rendering in browser
- Basic input handling

### Milestone 2: Visual Foundation
- 3D models loading
- Basic scene composition
- Camera system

### Milestone 3: Core Mechanics
- Car physics working
- Collision detection
- Basic controls feel good

### Milestone 4: Visual Identity
- Shaders implemented
- Night-time aesthetic achieved
- Post-processing working

### Milestone 5: Complete Game
- Full gameplay loop
- Multiple tracks
- UI and feedback systems

---

## Learning Resources

### Rust
- [The Rust Book](https://doc.rust-lang.org/book/)
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/)
- Focus on: Ownership, Lifetimes, ECS patterns

### Bevy
- [Bevy Book](https://bevyengine.org/learn/book/introduction/)
- [Bevy Examples](https://github.com/bevyengine/bevy/tree/main/examples)
- Focus on: ECS, Systems, Plugins

### WebAssembly
- [wasm-pack documentation](https://rustwasm.github.io/wasm-pack/)
- [WebAssembly with Rust](https://rustwasm.github.io/book/)

### Game Development
- Arcade racing physics tutorials
- Raycast vehicle suspension guides
- Shader programming tutorials

### 3D Modeling
- Blender tutorials (if creating own assets)
- GLTF format specification

---

## Estimated Timeline

- **Phase 1**: 1-2 weeks (setup + basic rendering)
- **Phase 2**: 2-3 weeks (asset pipeline + modeling)
- **Phase 3**: 4-6 weeks (physics tuning is time-consuming)
- **Phase 4**: 3-4 weeks (shader development)
- **Phase 5**: 2-3 weeks (gameplay systems)
- **Phase 6**: 2-3 weeks (polish)

**Total**: ~14-21 weeks for a complete game

---

## Notes

- Don't try to do everything at once
- Each phase builds on the previous
- Physics tuning (Phase 3) is the most critical and time-consuming
- Visual polish (Phase 4) can be done incrementally
- Regular testing in browser is essential
- Performance optimization should happen throughout, not just at the end

