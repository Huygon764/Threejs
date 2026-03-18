# Three.js Playground

## Project Structure

```
src/
  app/
    page.tsx                          # Home page - grid of all examples
    layout.tsx                        # Root layout
    examples/
      basic/
        01-hello-cube/page.tsx
        02-geometries/page.tsx
        03-materials/page.tsx
        04-lighting/page.tsx
      intermediate/
        05-textures/page.tsx
        06-load-model/page.tsx
        07-animation/page.tsx
        08-camera-controls/page.tsx
        09-responsive/page.tsx
      advanced/
        10-physics/page.tsx
        11-particles/page.tsx
        12-post-processing/page.tsx
        13-shaders/page.tsx
        14-environment/page.tsx
  components/
    ExampleLayout.tsx                 # Shared layout wrapper (header + Leva)
  lib/
    examples.ts                       # Example registry (metadata for home page)
```

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- React Three Fiber (@react-three/fiber) + Drei (@react-three/drei)
- Leva (debug UI controls)
- @react-three/rapier (physics)
- @react-three/postprocessing (effects)
- Tailwind CSS (UI layout)

## How to Add a New Example

1. Create a new folder under the appropriate category: `src/app/examples/{category}/{number}-{name}/`
2. Create `page.tsx` with `"use client"` directive (Three.js requires client-side rendering)
3. Use `ExampleLayout` wrapper for consistent header and Leva panel
4. Add the example metadata to `src/lib/examples.ts`

## Conventions

- All examples are client components ("use client")
- Each example is self-contained in its own route
- Use Leva controls for interactive parameters
- Comments in code are in Vietnamese (for learning purposes)
