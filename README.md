# Three.js Playground

A collection of React Three Fiber examples, from basic concepts to advanced techniques.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the example gallery.

## Examples

### Basic
- **01 - Hello Cube**: Spinning cube with color and speed controls
- **02 - Geometries**: Box, Sphere, Torus, Cone, Cylinder, and more
- **03 - Materials**: Comparing Basic, Lambert, Phong, Standard materials
- **04 - Lighting**: Ambient, Point, Directional, Spot lights

### Intermediate
- **05 - Textures**: Procedural textures with normal maps
- **06 - Load Model**: Loading GLTF/GLB models
- **07 - Animation**: Position, rotation, scale animation with useFrame
- **08 - Camera Controls**: OrbitControls with zoom, pan, rotate
- **09 - Responsive**: Viewport-adaptive 3D scenes

### Advanced
- **10 - Physics**: Rigid body physics with Rapier
- **11 - Particles**: Snow and star particle systems
- **12 - Post Processing**: Bloom, Vignette, Chromatic Aberration
- **13 - Shaders**: Custom vertex/fragment shaders
- **14 - Environment**: HDR environment maps and reflections

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- React Three Fiber + Drei
- Leva (debug UI)
- @react-three/rapier (physics)
- @react-three/postprocessing (effects)
- Tailwind CSS
