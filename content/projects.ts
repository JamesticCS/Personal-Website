// Updated: Dec. 3, 2026

export type Project = {
  title: string
  date: string
  tools: string
  description: string
  githubUrl: string
  demoUrl?: string
  image?: { src: string; alt: string } // thumbnail in public/projects
}

export type OtherProject = {
  title: string
  summary: string
  githubUrl: string
  liveUrl?: string
}

// Main projects, shown in full.
export const projects: Project[] = [
  {
    title: 'Neural Operators vs. Classical PDE Solvers',
    date: 'Oct. – Nov. 2026',
    tools: 'C++, Python (PyTorch), WebAssembly',
    description:
      'Benchmarked neural operators (FNO, DeepONet, U-Net, written from scratch in PyTorch) against validated C++ solvers on 11 PDEs, from diffusion to shocks and chaos. Found the classical solvers usually win at matched accuracy; built an ensemble-based error indicator that flags unreliable predictions and routes them to a solver.',
    githubUrl: 'https://github.com/JamesticCS/neural-operators-vs-pde-solvers',
    demoUrl: 'https://jamesticcs.github.io/neural-operators-vs-pde-solvers/',
    image: {
      src: '/projects/neural-operators.png',
      alt: 'Plot from the demo: a neural network and a numerical solver both tracking a Burgers equation solution with shocks',
    },
  },
  {
    title: 'Point Vortex Dynamics',
    date: 'Nov. 2026',
    tools: 'Python (NumPy, SciPy), JavaScript',
    description:
      'A tested Python package modelling point vortices as a Hamiltonian system in several geometries, with an interactive browser demo. Uses symplectic integration to conserve energy over long simulations where RK4 drifts, and reproduces classical vortex stability results via linear stability analysis.',
    githubUrl: 'https://github.com/JamesticCS/point-vortices',
    demoUrl: 'https://jamesticcs.github.io/point-vortices/',
    image: {
      src: '/projects/point-vortices.jpg',
      alt: 'Simulation of a vortex pair behind a cylinder in a uniform stream, with streamlines',
    },
  },
]

// Smaller projects, one line each.
export const otherProjects: OtherProject[] = [
  {
    title: 'Physicle',
    summary: 'A daily physics word puzzle inspired by Wordle',
    githubUrl: 'https://github.com/JamesticCS/Physicle',
    liveUrl: 'https://physicle.ca/',
  },
  {
    title: 'ION-Bus Connect',
    summary: 'Visualization of ION light rail–bus transfers in Waterloo Region',
    githubUrl: 'https://github.com/JamesticCS/ion-bus-connect',
  },
  {
    title: 'WatPlan',
    summary: 'Degree-planning tool for University of Waterloo students',
    githubUrl: 'https://github.com/JamesticCS/WatPlan',
    liveUrl: 'https://watplan.app',
  },
]
