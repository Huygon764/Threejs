// Registry chứa metadata của tất cả examples
export interface Example {
  slug: string;
  title: string;
  description: string;
  category: "Basic" | "Intermediate" | "Advanced";
  path: string;
}

export const examples: Example[] = [
  {
    slug: "01-hello-cube",
    title: "Hello Cube",
    description: "Cube xoay don gian, control mau sac va toc do xoay bang Leva",
    category: "Basic",
    path: "/examples/basic/01-hello-cube",
  },
  {
    slug: "02-geometries",
    title: "Geometries",
    description: "Cac loai geometry co ban: Box, Sphere, Torus, Cone, Cylinder",
    category: "Basic",
    path: "/examples/basic/02-geometries",
  },
  {
    slug: "03-materials",
    title: "Materials",
    description: "So sanh cac loai material: Basic, Standard, Phong, Physical",
    category: "Basic",
    path: "/examples/basic/03-materials",
  },
  {
    slug: "04-lighting",
    title: "Lighting",
    description: "Demo cac loai light: Ambient, Point, Directional, Spot",
    category: "Basic",
    path: "/examples/basic/04-lighting",
  },
  {
    slug: "05-textures",
    title: "Textures",
    description: "Load textures len cube voi normal map va roughness map",
    category: "Intermediate",
    path: "/examples/intermediate/05-textures",
  },
  {
    slug: "06-load-model",
    title: "Load Model",
    description: "Load file GLTF/GLB model vao scene",
    category: "Intermediate",
    path: "/examples/intermediate/06-load-model",
  },
  {
    slug: "07-animation",
    title: "Animation",
    description: "Animate object position, rotation, scale voi useFrame",
    category: "Intermediate",
    path: "/examples/intermediate/07-animation",
  },
  {
    slug: "08-camera-controls",
    title: "Camera Controls",
    description: "OrbitControls: zoom, pan, rotate va reset camera",
    category: "Intermediate",
    path: "/examples/intermediate/08-camera-controls",
  },
  {
    slug: "09-responsive",
    title: "Responsive Scene",
    description: "Scene tu dong responsive theo kich thuoc window",
    category: "Intermediate",
    path: "/examples/intermediate/09-responsive",
  },
  {
    slug: "10-physics",
    title: "Physics",
    description: "Physics co ban voi Rapier: ball roi va bounce",
    category: "Advanced",
    path: "/examples/advanced/10-physics",
  },
  {
    slug: "11-particles",
    title: "Particles",
    description: "Particle system: hieu ung tuyet roi va ngoi sao",
    category: "Advanced",
    path: "/examples/advanced/11-particles",
  },
  {
    slug: "12-post-processing",
    title: "Post Processing",
    description: "Bloom, vignette effects voi postprocessing",
    category: "Advanced",
    path: "/examples/advanced/12-post-processing",
  },
  {
    slug: "13-shaders",
    title: "Shaders",
    description: "Custom shader: gradient va wave effect",
    category: "Advanced",
    path: "/examples/advanced/13-shaders",
  },
  {
    slug: "14-environment",
    title: "Environment",
    description: "HDR environment map va reflections",
    category: "Advanced",
    path: "/examples/advanced/14-environment",
  },
];
