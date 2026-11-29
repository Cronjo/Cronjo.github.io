import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

const STATIONS = [
  {
    portalLabel: 'PORTAL 01 // VISOR REALIDAD VIRTUAL',
    tag: 'ESTACIÓN 01 / 04',
    title: 'VR / AR & Videojuegos',
    desc: 'Gira el cubículo y haz scroll para entrar a través del visor VR.',
    color: 0xFE3925,
    projects: [
      {
        name: 'Simulador Inmersivo de Entrenamiento VR',
        detail: 'Experiencia interactiva en realidad virtual con físicas en tiempo real, hand-tracking y optimización para Meta Quest.',
        tags: 'Unity 3D · C# · OpenXR · Blender',
        disciplines: ['VR DEVELOPMENT', 'UNITY 3D', 'C#', 'INTERACTION DESIGN', 'OPTIMIZATION'],
        summary: 'Diseño y desarrollo de una experiencia de realidad virtual inmersiva con físicas en tiempo real, interacción natural con manos y rendimiento estable a 90 FPS en visores autónomos.',
        accentColor: '#FE3925',
        repoUrl: 'https://github.com/Cronjo',
        cards: [
          { tag: '01 / ENTORNO', title: 'Escenario 3D & Iluminación Baked', bg: 'linear-gradient(135deg, #FE3925, #8C030E)' },
          { tag: '02 / INTERACCIÓN', title: 'Físicas XR & Hand Tracking', bg: 'linear-gradient(135deg, #000000, #2b090c)' },
          { tag: '03 / UI ESPACIAL', title: 'Interfaces Diegéticas en VR', bg: 'linear-gradient(135deg, #FE8141, #FE3925)' },
        ],
      },
      {
        name: 'Prototipo de Videojuego & Entornos Interactivos',
        detail: 'Diseño de niveles, iluminación baked/realtime, lógica de gameplay y UI espacial.',
        tags: 'Unity · C# · Shader Graph',
        disciplines: ['GAME DESIGN', 'LEVEL ART', 'SHADERS', 'C# SCRIPTING'],
        summary: 'Arquitectura de mecánicas de juego, sistemas de eventos modulares y ambientación visual estilizada construida en Unity.',
        accentColor: '#8C030E',
        repoUrl: 'https://github.com/Cronjo',
        cards: [
          { tag: '01 / GAMEPLAY', title: 'Controlador y Sistemas Modulares', bg: 'linear-gradient(135deg, #FE8141, #8C030E)' },
          { tag: '02 / SHADERS', title: 'Materiales Reactivos en Shader Graph', bg: 'linear-gradient(135deg, #000000, #27272a)' },
          { tag: '03 / LEVEL DESIGN', title: 'Flujo de Cámara y Ritmo Visual', bg: 'linear-gradient(135deg, #FE3925, #000000)' },
        ],
      },
    ],
  },
  {
    portalLabel: 'PORTAL 02 // MAQUETA ARQUITECTÓNICA',
    tag: 'ESTACIÓN 02 / 04',
    title: 'Modelado 3D & ArchViz',
    desc: 'Haz scroll para atravesar la puerta de la maqueta arquitectónica.',
    color: 0x8C030E,
    projects: [
      {
        name: 'Visualización Arquitectónica & Producto',
        detail: 'Renders fotorrealistas de interiores y diseño de producto con materiales PBR procedurales e iluminación natural.',
        tags: 'Blender · Maya · Substance Painter · CAD',
        disciplines: ['ARCHVIZ', '3D MODELING', 'PBR TEXTURING', 'LIGHTING', 'CAD'],
        summary: 'Creación de visualizaciones arquitectónicas y de producto de alta fidelidad, cuidando la precisión geométrica CAD, materiales físicos y composición fotográfica.',
        accentColor: '#8C030E',
        repoUrl: 'https://www.behance.net/',
        cards: [
          { tag: '01 / CLAY RENDER', title: 'Topología y Precisión Geométrica', bg: 'linear-gradient(135deg, #8C030E, #2b0105)' },
          { tag: '02 / MATERIALES PBR', title: 'Texturizado en Substance Painter', bg: 'linear-gradient(135deg, #000000, #1f1f22)' },
          { tag: '03 / RENDER FINAL', title: 'Iluminación Global y Postproceso', bg: 'linear-gradient(135deg, #FE3925, #8C030E)' },
        ],
      },
      {
        name: 'Personajes y Assets Game-Ready',
        detail: 'Modelado high-poly a low-poly, retopología limpia, mapeado UV y bake de texturas.',
        tags: 'Blender · Maya · Substance Designer',
        disciplines: ['CHARACTER ART', 'RETOPOLOGY', 'UV MAPPING', 'BAKING'],
        summary: 'Pipeline completo de producción 3D para videojuegos y animación: esculpido, retopología optimizada para deformación y texturizado PBR.',
        accentColor: '#FE3925',
        repoUrl: 'https://www.behance.net/',
        cards: [
          { tag: '01 / SCULPT', title: 'Detalle High-Poly y Silueta', bg: 'linear-gradient(135deg, #FE8141, #8C030E)' },
          { tag: '02 / WIREFRAME', title: 'Retopología y Flujo de Loops', bg: 'linear-gradient(135deg, #000000, #27272a)' },
          { tag: '03 / LOOKDEV', title: 'Presentación en Motor en Tiempo Real', bg: 'linear-gradient(135deg, #8C030E, #000000)' },
        ],
      },
    ],
  },
  {
    portalLabel: 'PORTAL 03 // LENTE DE CÁMARA',
    tag: 'ESTACIÓN 03 / 04',
    title: 'Audiovisual & Motion',
    desc: 'Haz scroll para entrar por el objetivo de la cámara de rodaje.',
    color: 0xFE8141,
    projects: [
      {
        name: 'Producción Audiovisual & Microlearning',
        detail: 'Guionización, dirección de rodaje en campo, edición multicámara, etalonaje y mezcla de sonido.',
        tags: 'Premiere Pro · After Effects · DaVinci',
        disciplines: ['VIDEO PRODUCTION', 'DIRECTING', 'COLOR GRADING', 'SOUND MIX'],
        summary: 'Gestión completa del ciclo audiovisual para piezas educativas y corporativas: desde el guion técnico y rodaje en campo hasta la corrección de color final.',
        accentColor: '#d9531e',
        repoUrl: 'https://www.behance.net/',
        cards: [
          { tag: '01 / PREPRODUCCIÓN', title: 'Guionización y Dirección en Campo', bg: 'linear-gradient(135deg, #FE8141, #b83b0e)' },
          { tag: '02 / MONTAJE', title: 'Edición Narrativa y Ritmo', bg: 'linear-gradient(135deg, #000000, #261209)' },
          { tag: '03 / POSTPRODUCCIÓN', title: 'Etalonaje y Mezcla de Audio', bg: 'linear-gradient(135deg, #8C030E, #FE8141)' },
        ],
      },
      {
        name: 'Motion Graphics & Composición VFX',
        detail: 'Animación tipográfica, integración 3D en video real y piezas publicitarias dinámicas.',
        tags: 'After Effects · Blender · Illustrator',
        disciplines: ['MOTION DESIGN', '2D/3D INTEGRATION', 'VFX', 'ART DIRECTION'],
        summary: 'Diseño de sistemas gráficos animados e integración de elementos tridimensionales para campañas digitales y contenido audiovisual.',
        accentColor: '#8C030E',
        repoUrl: 'https://www.behance.net/',
        cards: [
          { tag: '01 / STORYBOARD', title: 'Dirección de Arte y Estilo Visual', bg: 'linear-gradient(135deg, #FE3925, #8C030E)' },
          { tag: '02 / ANIMACIÓN', title: 'Keyframing y Curvas de Movimiento', bg: 'linear-gradient(135deg, #000000, #1f1f22)' },
          { tag: '03 / COMPOSITING', title: 'Integración 3D y Acabado Final', bg: 'linear-gradient(135deg, #FE8141, #000000)' },
        ],
      },
    ],
  },
  {
    portalLabel: 'PORTAL 04 // PANTALLA INTERACTIVA',
    tag: 'ESTACIÓN 04 / 04',
    title: 'Desarrollo Web & UX/UI',
    desc: 'Haz scroll para sumergirte en la interfaz digital.',
    color: 0x18181b,
    projects: [
      {
        name: 'Portafolio Interactivo 3D (WebGL)',
        detail: 'Desarrollo front-end desde cero combinando Three.js, animación por scroll y diseño responsivo.',
        tags: 'HTML5 · CSS3 · JavaScript · Three.js · Vite',
        disciplines: ['CREATIVE DEV', 'THREE.JS', 'WEBGL', 'FRONT-END', 'UX MOTION'],
        summary: 'Arquitectura web que fusiona navegación espacial en 3D con una presentación editorial clara, permitiendo explorar múltiples disciplinas sin fricción.',
        accentColor: '#000000',
        repoUrl: 'https://github.com/Cronjo/Cronjo.github.io',
        cards: [
          { tag: '01 / ARQUITECTURA 3D', title: 'Escena Interactiva en Three.js', bg: 'linear-gradient(135deg, #000000, #8C030E)' },
          { tag: '02 / SCROLLYTELLING', title: 'Transición de Portales y Fade-In', bg: 'linear-gradient(135deg, #FE3925, #000000)' },
          { tag: '03 / CI/CD', title: 'Despliegue Automatizado en GitHub Pages', bg: 'linear-gradient(135deg, #8C030E, #FE8141)' },
        ],
      },
      {
        name: 'Diseño UX/UI para Apps Móviles y Web',
        detail: 'Arquitectura de información, wireframes, sistemas de diseño y prototipos navegables centrados en el usuario.',
        tags: 'Figma · Design Thinking · Front-End',
        disciplines: ['UX DESIGN', 'UI DESIGN', 'DESIGN SYSTEMS', 'PROTOTYPING'],
        summary: 'Diseño de productos digitales centrados en la usabilidad, accesibilidad y consistencia visual desde la investigación hasta la implementación web.',
        accentColor: '#8C030E',
        repoUrl: 'https://www.behance.net/',
        cards: [
          { tag: '01 / RESEARCH & UX', title: 'Flujos de Usuario y Wireframing', bg: 'linear-gradient(135deg, #8C030E, #000000)' },
          { tag: '02 / UI SYSTEM', title: 'Componentes Escalables y Tipografía', bg: 'linear-gradient(135deg, #000000, #27272a)' },
          { tag: '03 / RESPONSIVE', title: 'Adaptación Móvil y Web Accesible', bg: 'linear-gradient(135deg, #FE3925, #8C030E)' },
        ],
      },
    ],
  },
]

// 1. Escena, Cámara y Renderizador
const container = document.getElementById('canvas-container')
const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.05, 100)
camera.position.set(6.2, 4.6, 6.2)

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.localClippingEnabled = true
renderer.outputColorSpace = THREE.SRGBColorSpace
container.appendChild(renderer.domElement)

// 2. Iluminación
scene.add(new THREE.AmbientLight(0xffffff, 1.4))
const dirLight = new THREE.DirectionalLight(0xffffff, 1.5)
dirLight.position.set(6, 10, 5)
dirLight.castShadow = true
dirLight.shadow.mapSize.set(1024, 1024)
scene.add(dirLight)

// 3. Cubículo de 4 cuadrantes con objetos-portal distintos en cada escritorio
const cubicleGroup = new THREE.Group()
cubicleGroup.position.y = -0.35
scene.add(cubicleGroup)

const wallMat = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.75 })
const deskMat = new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.35 })
const darkMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.4 })

const wall1 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.8, 0.12), wallMat)
wall1.position.y = 0.9
wall1.castShadow = true
wall1.receiveShadow = true
cubicleGroup.add(wall1)

const wall2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 4.4), wallMat)
wall2.position.y = 0.9
wall2.castShadow = true
wall2.receiveShadow = true
cubicleGroup.add(wall2)

const floor = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.1, 4.6), deskMat)
floor.receiveShadow = true
cubicleGroup.add(floor)

const portalAnchors = []
const quadrantGroups = []

STATIONS.forEach((station, index) => {
  const quadrant = new THREE.Group()
  quadrant.rotation.y = (-index * Math.PI) / 2

  const deskA = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.75), deskMat)
  deskA.position.set(1.05, 0.72, 0.45)
  deskA.castShadow = true
  deskA.receiveShadow = true
  quadrant.add(deskA)

  const deskB = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 1.2), deskMat)
  deskB.position.set(0.45, 0.72, 1.35)
  deskB.castShadow = true
  deskB.receiveShadow = true
  quadrant.add(deskB)

  // Grupo del objeto-portal sobre el escritorio
  const portalObj = new THREE.Group()
  portalObj.position.set(1.12, 0.95, 0.48)
  portalObj.rotation.y = 0.35

  const glowMat = new THREE.MeshStandardMaterial({
    color: station.color,
    emissive: 0xFE3925,
    emissiveIntensity: 0.65,
  })

  if (index === 0) {
    // 01: Gafas VR sobre soporte
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 0.22), darkMat)
    stand.position.y = -0.08
    portalObj.add(stand)

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.24), deskMat)
    visor.position.y = 0.08
    visor.castShadow = true
    portalObj.add(visor)

    const lenses = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.03), glowMat)
    lenses.position.set(0, 0.08, 0.125)
    portalObj.add(lenses)
  } else if (index === 1) {
    // 02: Maqueta arquitectónica con puerta abierta
    const houseBody = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.44, 0.56), deskMat)
    houseBody.position.y = 0.04
    houseBody.castShadow = true
    portalObj.add(houseBody)

    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.28, 4), new THREE.MeshStandardMaterial({ color: 0x8C030E }))
    roof.position.y = 0.4
    roof.rotation.y = Math.PI / 4
    portalObj.add(roof)

    const doorway = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.28, 0.03), glowMat)
    doorway.position.set(0, -0.04, 0.285)
    portalObj.add(doorway)
  } else if (index === 2) {
    // 03: Cámara de cine con objetivo
    const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.42), darkMat)
    camBody.position.y = 0.06
    camBody.castShadow = true
    portalObj.add(camBody)

    const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.24, 24), darkMat)
    lensBarrel.rotation.x = Math.PI / 2
    lensBarrel.position.set(0, 0.06, 0.28)
    portalObj.add(lensBarrel)

    const glass = new THREE.Mesh(new THREE.CircleGeometry(0.11, 24), glowMat)
    glass.position.set(0, 0.06, 0.405)
    portalObj.add(glass)
  } else {
    // 04: Monitor panorámico de desarrollo Web
    const monitorBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.46, 0.08), darkMat)
    monitorBody.position.y = 0.12
    monitorBody.castShadow = true
    portalObj.add(monitorBody)

    const screenMesh = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.38, 0.02), glowMat)
    screenMesh.position.set(0, 0.12, 0.045)
    portalObj.add(screenMesh)
  }

  // Anclas de zoom
  const lookPoint = new THREE.Object3D()
  lookPoint.position.set(0, 0.05, 0)
  portalObj.add(lookPoint)

  const camPoint = new THREE.Object3D()
  camPoint.position.set(0, 0.05, 0.34)
  portalObj.add(camPoint)

  portalAnchors.push({ lookPoint, camPoint })
  quadrant.add(portalObj)

  quadrantGroups.push(quadrant)
  cubicleGroup.add(quadrant)
})

// =========================================================
// BARRIDO ESPACIAL CON UN SOLO PLANO DE CORTE
// =========================================================
let isClayWireframe = false
let wipeProgress = 0 // 0 = 100% Texturas, 1 = 100% Clay + Wireframe
let targetWipe = 0
const clayOverlays = []

const wipeNormal = new THREE.Vector3(1, 0, 1).normalize()
const clayClipPlane = new THREE.Plane(wipeNormal.clone(), -4.5)

const clayMaterial = new THREE.MeshStandardMaterial({
  color: 0xd4d4d8,
  roughness: 0.85,
  metalness: 0.05,
  polygonOffset: true,
  polygonOffsetFactor: -1,
  polygonOffsetUnits: -1,
  clippingPlanes: [clayClipPlane],
})

const wireLineMaterial = new THREE.LineBasicMaterial({
  color: 0xFE3925,
  transparent: true,
  opacity: 0.65,
  clippingPlanes: [clayClipPlane],
})

function setupScanlineWipe(targetGroup) {
  const baseMeshes = []
  targetGroup.traverse((child) => {
    if (child.isMesh && !child.userData.isClayOverlay) {
      baseMeshes.push(child)
    }
  })

  baseMeshes.forEach((mesh) => {
    const clayMesh = new THREE.Mesh(mesh.geometry, clayMaterial)
    clayMesh.userData.isClayOverlay = true
    clayMesh.visible = wipeProgress > 0.001
    clayMesh.castShadow = mesh.castShadow
    clayMesh.receiveShadow = mesh.receiveShadow

    const edges = new THREE.EdgesGeometry(mesh.geometry, 15)
    const wireLines = new THREE.LineSegments(edges, wireLineMaterial)
    clayMesh.add(wireLines)

    mesh.add(clayMesh)
    clayOverlays.push(clayMesh)
  })
}

setupScanlineWipe(cubicleGroup)

// Carga e instanciado de la silla custom (/models/silla.glb) en los 4 cuadrantes
const gltfLoader = new GLTFLoader()
gltfLoader.load(
  '/models/silla.glb',
  (gltf) => {
    const baseChair = gltf.scene
    baseChair.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })

    // Normaliza escala si el modelo viene muy grande o muy pequeño de Blender
    const box = new THREE.Box3().setFromObject(baseChair)
    const size = box.getSize(new THREE.Vector3())
    if (size.y > 0) {
      const targetHeight = 1.14 // Altura acorde al escritorio (0.72m)
      const scaleFactor = targetHeight / size.y
      baseChair.scale.setScalar(scaleFactor)
    }

    quadrantGroups.forEach((quadrant) => {
      const chairInstance = baseChair.clone()
      chairInstance.position.set(1.32, 0.05, 1.38)
      chairInstance.rotation.y = Math.PI - 0.35 // Mirando hacia el escritorio
      quadrant.add(chairInstance)
      setupScanlineWipe(chairInstance)
    })
  },
  undefined,
  (error) => {
    console.error('Error cargando /models/silla.glb:', error)
  }
)

function updateScanlineWipe(delta) {
  const speed = 1.9
  if (Math.abs(targetWipe - wipeProgress) < 0.002) {
    wipeProgress = targetWipe
  } else {
    const dir = targetWipe > wipeProgress ? 1 : -1
    wipeProgress = Math.min(Math.max(wipeProgress + dir * delta * speed, 0), 1)
  }

  const minBound = -4.5
  const maxBound = 4.5
  clayClipPlane.constant = minBound + wipeProgress * (maxBound - minBound)

  const showClayLayer = wipeProgress > 0.001
  for (let i = 0; i < clayOverlays.length; i++) {
    clayOverlays[i].visible = showClayLayer
  }
}

const wireBtn = document.getElementById('toggle-wireframe')
wireBtn.addEventListener('click', () => {
  isClayWireframe = !isClayWireframe
  targetWipe = isClayWireframe ? 1 : 0
  wireBtn.classList.toggle('active', isClayWireframe)
})

// 4. Controles de órbita
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.06
controls.enableZoom = false
controls.enablePan = false
controls.minPolarAngle = Math.PI / 3.2
controls.maxPolarAngle = Math.PI / 2.6

// 5. Lógica de estados, Portal Fade-In Black y Micrositio Blanco
let activeIndex = -1
let lockedStationIndex = 0
let targetOrbitAngle = null
let scrollProgress = 0
let isProjectOpen = false

const scrollTrack = document.getElementById('scroll-track')
const topNav = document.querySelector('.top-nav')
const hudTag = document.getElementById('hud-tag')
const hudTitle = document.getElementById('hud-title')
const hudDesc = document.getElementById('hud-desc')
const rotButtons = document.querySelectorAll('.rot-btn')
const portalTabs = document.querySelectorAll('.portal-tab')
const portalPath = document.getElementById('portal-path')
const portalAreaTitle = document.getElementById('portal-area-title')
const portalAreaSubtitle = document.getElementById('portal-area-subtitle')
const portalProjectList = document.getElementById('portal-project-list')
const portalOverlay = document.getElementById('portal-overlay')
const megaHeader = document.getElementById('mega-header')
const introCopy = document.getElementById('intro-copy')
const stationHud = document.getElementById('station-hud')
const toolsBar = document.getElementById('tools-bar')

// Micrositio plano en blanco
const projectShowcase = document.getElementById('project-showcase')
const showcaseTitle = document.getElementById('showcase-title')
const showcaseDisciplines = document.getElementById('showcase-disciplines')
const showcaseSummary = document.getElementById('showcase-summary')
const showcaseCta = document.getElementById('showcase-cta')
const showcaseGallery = document.getElementById('showcase-gallery')

function getPortalEndScroll() {
  return scrollTrack.offsetHeight - window.innerHeight
}

function openProjectShowcase(project) {
  isProjectOpen = true
  showcaseTitle.textContent = project.name
  showcaseTitle.style.color = project.accentColor
  showcaseSummary.textContent = project.summary
  showcaseCta.setAttribute('href', project.repoUrl)

  showcaseDisciplines.innerHTML = project.disciplines
    .map((d) => `<span>${d}</span>`)
    .join('')

  showcaseGallery.innerHTML = project.cards
    .map(
      (c) => `
      <div class="gallery-card" style="background: ${c.bg};">
        <span>${c.tag}</span>
        <h4>${c.title}</h4>
      </div>
    `
    )
    .join('')

  projectShowcase.classList.remove('hidden')
  requestAnimationFrame(() => {
    projectShowcase.scrollIntoView({ behavior: 'smooth' })
  })
}

function renderStationData(index) {
  if (index === activeIndex) return
  activeIndex = index
  const data = STATIONS[index]

  hudTag.textContent = data.tag
  hudTitle.textContent = data.title
  hudDesc.textContent = data.desc
  portalPath.textContent = data.portalLabel
  portalAreaTitle.textContent = data.title
  portalAreaSubtitle.textContent = 'Elige un proyecto para abrir su micrositio o desliza hacia abajo.'

  portalProjectList.innerHTML = data.projects
    .map(
      (proj, projIdx) => `
      <article class="project-item" data-proj-idx="${projIdx}">
        <div>
          <h4>${proj.name}</h4>
          <p>${proj.detail}</p>
          <div class="project-tags">${proj.tags}</div>
        </div>
        <span class="open-case-badge">EXPLORAR ↗</span>
      </article>
    `
    )
    .join('')

  portalProjectList.querySelectorAll('.project-item').forEach((item) => {
    item.addEventListener('click', () => {
      const pIdx = Number(item.dataset.projIdx)
      openProjectShowcase(data.projects[pIdx])
    })
  })

  rotButtons.forEach((btn, i) => btn.classList.toggle('active', i === index))
  portalTabs.forEach((tab, i) => tab.classList.toggle('active', i === index))
}

function getClosestStationIndex(camPosition) {
  scene.updateMatrixWorld()
  let closestIdx = 0
  let minDistance = Infinity
  const probe = new THREE.Vector3()

  portalAnchors.forEach((anchor, idx) => {
    anchor.camPoint.getWorldPosition(probe)
    const dist = camPosition.distanceTo(probe)
    if (dist < minDistance) {
      minDistance = dist
      closestIdx = idx
    }
  })

  return closestIdx
}

function rotateToStation(idx) {
  lockedStationIndex = idx
  targetOrbitAngle = Math.PI / 4 - (idx * Math.PI) / 2
}

rotButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (scrollProgress <= 0.02) {
      rotateToStation(Number(btn.dataset.angle))
    }
  })
})

portalTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const idx = Number(tab.dataset.station)
    rotateToStation(idx)
    renderStationData(idx)
  })
})

document.getElementById('portal-scroll-cue').addEventListener('click', () => {
  const currentStation = STATIONS[lockedStationIndex]
  if (currentStation && currentStation.projects[0]) {
    openProjectShowcase(currentStation.projects[0])
  }
})

document.getElementById('nav-projects').addEventListener('click', (e) => {
  e.preventDefault()
  window.scrollTo({ top: getPortalEndScroll(), behavior: 'smooth' })
})

document.getElementById('portal-exit').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

document.getElementById('back-to-portal').addEventListener('click', () => {
  window.scrollTo({ top: getPortalEndScroll(), behavior: 'smooth' })
})

controls.addEventListener('start', () => {
  targetOrbitAngle = null
})

// 6. Control estricto por Scroll + Fade-in Black progresivo + Transición al micrositio blanco
window.addEventListener('scroll', () => {
  const portalEnd = getPortalEndScroll()
  scrollProgress = portalEnd > 0 ? Math.min(Math.max(window.scrollY / portalEnd, 0), 1) : 0

  if (isProjectOpen && window.scrollY <= portalEnd - 30) {
    isProjectOpen = false
    projectShowcase.classList.add('hidden')
    window.scrollTo({ top: portalEnd, behavior: 'instant' })
    scrollProgress = 1
  }

  const isZooming = scrollProgress > 0.02
  controls.enabled = !isZooming
  container.style.pointerEvents = isZooming ? 'none' : 'auto'
  stationHud.style.pointerEvents = isZooming ? 'none' : 'auto'

  if (isZooming) {
    targetOrbitAngle = null
  }

  const moveProgress = Math.min(scrollProgress * 2.2, 1)
  const liftDistance = megaHeader.offsetHeight + 8
  topNav.style.transform = `translateY(-${moveProgress * liftDistance}px)`
  topNav.classList.toggle('docked-top', moveProgress > 0.75)

  const fadeOut = Math.max(0, 1 - scrollProgress * 2.4)
  megaHeader.style.opacity = fadeOut
  megaHeader.style.pointerEvents = fadeOut < 0.1 ? 'none' : 'auto'
  introCopy.style.opacity = fadeOut
  stationHud.style.opacity = fadeOut
  toolsBar.style.opacity = fadeOut

  const blackFade = Math.min(Math.max((scrollProgress - 0.65) / 0.3, 0), 1)
  portalOverlay.style.opacity = blackFade
  if (blackFade > 0.85) {
    portalOverlay.classList.add('visible')
    portalOverlay.setAttribute('aria-hidden', 'false')
  } else {
    portalOverlay.classList.remove('visible')
    portalOverlay.setAttribute('aria-hidden', 'true')
  }
})

window.addEventListener(
  'wheel',
  (e) => {
    if (!isProjectOpen && scrollProgress >= 0.98 && e.deltaY > 25) {
      const currentStation = STATIONS[lockedStationIndex]
      if (currentStation && currentStation.projects[0]) {
        openProjectShowcase(currentStation.projects[0])
      }
    }
  },
  { passive: true }
)

const orbitCamPos = new THREE.Vector3(6.2, 4.6, 6.2)
const orbitTarget = new THREE.Vector3(0, 0, 0)
const tempCamWorld = new THREE.Vector3()
const tempLookWorld = new THREE.Vector3()
const clock = new THREE.Clock()

// 7. Bucle de animación
function animate() {
  requestAnimationFrame(animate)
  const delta = clock.getDelta()

  if (scrollProgress <= 0.02) {
    if (targetOrbitAngle !== null) {
      const radius = Math.hypot(orbitCamPos.x, orbitCamPos.z)
      const currentAngle = Math.atan2(orbitCamPos.x, orbitCamPos.z)
      let diff = targetOrbitAngle - currentAngle
      while (diff < -Math.PI) diff += Math.PI * 2
      while (diff > Math.PI) diff -= Math.PI * 2

      const nextAngle = currentAngle + diff * 0.08
      orbitCamPos.x = Math.sin(nextAngle) * radius
      orbitCamPos.z = Math.cos(nextAngle) * radius
      camera.position.copy(orbitCamPos)

      if (Math.abs(diff) < 0.01) targetOrbitAngle = null
    }

    controls.update()
    orbitCamPos.copy(camera.position)

    const closest = getClosestStationIndex(orbitCamPos)
    lockedStationIndex = closest
    renderStationData(closest)
  } else if (targetOrbitAngle !== null) {
    const radius = Math.hypot(orbitCamPos.x, orbitCamPos.z)
    orbitCamPos.x = Math.sin(targetOrbitAngle) * radius
    orbitCamPos.z = Math.cos(targetOrbitAngle) * radius
    targetOrbitAngle = null
  }

  const t = scrollProgress * scrollProgress * (3 - 2 * scrollProgress)
  scene.updateMatrixWorld()
  portalAnchors[lockedStationIndex].camPoint.getWorldPosition(tempCamWorld)
  portalAnchors[lockedStationIndex].lookPoint.getWorldPosition(tempLookWorld)

  camera.position.lerpVectors(orbitCamPos, tempCamWorld, t)
  const currentLook = new THREE.Vector3().lerpVectors(orbitTarget, tempLookWorld, t)
  camera.lookAt(currentLook)

  updateScanlineWipe(delta)
  renderer.render(scene, camera)
}

renderStationData(0)
animate()

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})