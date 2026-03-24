# Three.js / R3F — Basic Part Notes

## Scene Basics

### Canvas
- `<Canvas>` is a special React component that creates a 3D world inside your webpage.
- Everything inside Canvas is 3D (mesh, light...), not normal HTML.
- Everything outside Canvas is still normal React/Next.js.

### Camera
- Camera = your eyes in the 3D world.
- `camera={{ position: [3, 3, 3] }}` = your eyes stand at x=3, y=3, z=3, looking toward the origin (0,0,0).
- Change position = change your viewing angle. Like walking around an object in real life.
- Default camera looks at (0,0,0). So if your object is at (0,0,0), camera always points at it.

### 3D Coordinate System
- X = left / right
- Y = up / down
- Z = forward / back (toward you)
- Origin (0,0,0) = center of the 3D world.
- Every object has a position in this 3-number system. If not set, default is (0,0,0).

---

## Mesh

### What is a Mesh?
- A mesh is a visible 3D object in the scene.
- Every mesh needs exactly 2 things:
  - **Geometry** = the shape (what form it has)
  - **Material** = the surface (how it looks)
- Without geometry: nothing to draw. Without material: nothing to see.

### Geometry
- Geometry defines the shape: box, sphere, cone, torus, cylinder, etc.
- All 3D shapes are made of **triangles**. GPU can only draw triangles.
- Many small triangles placed together = looks like a smooth surface.
- `args` = constructor parameters. Example: `<boxGeometry args={[2, 2, 2]} />` = box with width 2, height 2, depth 2.
- For spheres: `<sphereGeometry args={[1.5, 32, 32]} />` = radius 1.5, 32 horizontal segments, 32 vertical segments.
- **Segments**: more = smoother but heavier for GPU. Less = rough/angular but lighter.
  - `args={[1.5, 4, 4]}` = very low poly, looks like a diamond.
  - `args={[1.5, 32, 32]}` = smooth enough for most cases.
  - `args={[1.5, 512, 512]}` = overkill, wastes performance for no visible difference.

### Wireframe
- Set `wireframe={true}` on material to see the triangle mesh structure.
- Useful for understanding how shapes are built from triangles.

---

## Material

### What is a Material?
- Material = the "paint" or "skin" of a mesh.
- Decides how the surface reacts to light, what color it is, how shiny or rough it looks.

### Types of Material

#### meshBasicMaterial
- Flat color only. Does not react to light at all.
- Turn off all lights → still fully visible with same color.
- Use case: when you just need a flat color, no lighting effects.

#### meshLambertMaterial
- Reacts to light: has bright side and dark side.
- But no shiny highlight (specular reflection).
- Looks like matte paint, clay, or a wall.

#### meshPhongMaterial
- Same as Lambert (reacts to light) but adds a **shiny highlight spot**.
- `shininess={100}` controls how sharp the highlight is. Higher = sharper and shinier.
- Looks like glossy plastic or car paint.

#### meshStandardMaterial (most commonly used)
- PBR (Physically Based Rendering) material. Most realistic.
- Has two key properties:
  - **roughness** (0 to 1):
    - 0 = super glossy, smooth like glass/mirror. Light reflects in a tight spot.
    - 1 = very rough, like sandpaper/concrete. Light scatters everywhere, no clear highlight.
  - **metalness** (0 to 1):
    - 0 = non-metal like plastic, wood, rubber.
    - 1 = metal like steel, gold, chrome. Reflects surrounding environment more.
- Most flexible: by adjusting roughness + metalness, you can simulate many real-world materials.

### How to tell materials apart visually
- Use a dark color (e.g. dark red) to see highlights more clearly.
- Basic = completely flat, no shading at all.
- Lambert = has shading (bright/dark sides) but no highlight dot.
- Phong = has shading + a bright highlight dot.
- Standard = depends on roughness/metalness settings.

---

## Lighting

### Why do we need light?
- Without light, most materials (Lambert, Phong, Standard) appear almost black.
- Only Basic material doesn't need light.
- Lights create bright/dark contrast → your eyes perceive 3D depth.

### Types of Light

#### ambientLight
- No position, no direction. Lights everything equally from everywhere.
- Like an overcast sky — everything gets some light, but no shadows, no depth.
- Use: prevent objects from being completely black on the unlit side.

#### directionalLight
- Has a direction, no specific position. All light rays are parallel.
- Like sunlight — sun is so far away that all rays are nearly parallel.
- Creates clear bright/dark sides on objects.

#### pointLight
- Has a position. Radiates light in **all directions** from that point.
- Like a light bulb hanging from the ceiling.
- Objects closer to it are brighter, farther = dimmer.
- Does NOT focus on one spot — it shines everywhere around it.

#### spotLight
- Has a position AND a direction. Shines in a **cone shape**.
- Like a flashlight or a stage spotlight.
- `angle` = how wide the cone opens. Small angle = narrow focused beam. Large angle = wide spread.
- `penumbra` = soft edge around the light cone. Makes the edge fade out instead of a hard cut.

### Common lighting setup
- `ambientLight` + `directionalLight` = basic setup for most scenes.
- Add `pointLight` or `spotLight` when you need special lighting effects.

---

## Animation

### useFrame
- Runs a callback function every single frame (~60 times per second).
- Used for continuous animation (rotation, movement, etc.).
- Does NOT cause React re-render. Changes the 3D object directly via ref.
- Much more efficient than calling setState 60 times per second.

### delta
- `delta` = time elapsed between the previous frame and the current frame, in seconds.
- At 60fps: delta ≈ 0.016s (1/60).
- At 120fps: delta ≈ 0.008s (1/120).
- **High FPS = small delta. Low FPS = large delta.**

### Frame-rate independent animation
- `rotation.x += delta * speed` → rotation is based on real time, not frame count.
- Fast machine (120fps): small delta × many frames = same total rotation per second.
- Slow machine (30fps): large delta × few frames = same total rotation per second.
- Without delta: `rotation.x += 0.05` → 120fps machine rotates twice as fast as 60fps machine.

### useRef
- `useRef<THREE.Mesh>(null!)` creates a reference to the actual 3D mesh object.
- After React mounts the component, `meshRef.current` points to the real Three.js Mesh.
- Used inside `useFrame` to directly modify position, rotation, scale, etc.
- `null!` = TypeScript non-null assertion. Tells TypeScript "trust me, this will not be null after mount".

---

## Helpers & Tools

### `<group>`
- Groups multiple 3D objects together, like `<div>` in HTML.
- Move the group = move all children together.
- Example: group a sphere + its label text, then position the whole group at once.

### OrbitControls (from @react-three/drei)
- Lets you interact with the camera using mouse:
  - Left click drag = rotate camera around the scene.
  - Scroll = zoom in/out.
  - Right click drag = pan (move sideways).
- Like walking around an object and looking at it from every angle.

### gridHelper
- Draws a flat grid on the ground.
- Helps you see where objects are in 3D space.
- Without it, objects feel like they're floating with no reference point.

### Leva (useControls)
- Creates a control panel on screen with sliders, color pickers, dropdowns, checkboxes.
- Change values in real-time → scene updates immediately.
- No need to edit code and refresh to test different values.
- `folder({...})` groups related controls together for cleaner UI.

---

## Misc

### "use client"
- Next.js App Router directive.
- Required because WebGL/Three.js only runs in the browser, not on the server.

### planeGeometry rotation trick
- `<planeGeometry>` is vertical by default (like a wall/poster).
- To make it a floor: rotate -90° around X axis → `rotation={[-Math.PI / 2, 0, 0]}`.
- `Math.PI / 2` = 90 degrees in radians.
- Negative = face up. Positive = face down.

### ExampleLayout
- Wrapper component for the playground UI (title, Leva panel area).
- Not related to Three.js. Just project-specific layout.
