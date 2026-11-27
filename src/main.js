import './style.css'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const STATIONS = [
  {
    id: 'ESTACION_01 :: VR_AR_GAMES',
    tag: 'ESTACIÓN 01 / 04',
    title: 'VR / AR & Videojuegos',
    desc: 'Gira el cubículo para elegir estación y haz scroll para entrar.',
    color: 0xff6b35,
    projects: [
      {
        name: 'Simulador Inmersivo de Entrenamiento VR',
        detail: 'Experiencia interactiva en realidad virtual con físicas en tiempo real, hand-tracking y optimización para Meta Quest.',
        tags: 'Unity 3D · C# · OpenXR · Blender',
        disciplines: ['VR DEVELOPMENT', 'UNITY 3D', 'C#', 'INTERACTION DESIGN', 'OPTIMIZATION'],
        summary: 'Diseño y desarrollo de una experiencia de realidad virtual inmersiva con físicas en tiempo real, interacción natural con manos y rendimiento estable a 90 FPS en visores autónomos.',
        accentColor: '#ea580c',
        repoUrl: 'https://github.com/Cronjo',
        cards: [
          { tag: '01 / ENTORNO', title: 'Escenario 3D & Iluminación Baked', bg: 'linear-gradient(135deg, #fb923c, #9a3412)' },
          { tag: '02 / INTERACCIÓN', title: 'Físicas XR & Hand Tracking', bg: 'linear-gradient(135deg, #18181b, #3f3f46)' },
          { tag: '03 / UI ESPACIAL', title: 'Interfaces Diegéticas en VR', bg: 'linear-gradient(135deg, #f97316, #7c2d12)' },
        ],
      },
      {
        name: 'Prototipo de Videojuego & Entornos Interactivos',
        detail: 'Diseño de niveles, iluminación baked/realtime, lógica de gameplay y UI espacial.',
        tags: 'Unity · C# · Shader Graph',
        disciplines: ['GAME DESIGN', 'LEVEL ART', 'SHADERS', 'C# SCRIPTING'],
        summary: 'Arquitectura de mecánicas de juego, sistemas de eventos modulares y ambientación visual estilizada construida en Unity.',
        accentColor: '#c2410c',
        repoUrl: 'https://github.com/Cronjo',
        cards: [
          { tag: '01 / GAMEPLAY', title: 'Controlador y Sistemas Modulares', bg: 'linear-gradient(135deg, #f59e0b, #78350f)' },
          { tag: '02 / SHADERS', title: 'Materiales Reactivos en Shader Graph', bg: 'linear-gradient(135deg, #09090b, #27272a)' },
          { tag: '03 / LEVEL DESIGN', title: 'Flujo de Cámara y Ritmo Visual', bg: 'linear-gradient(135deg, #ea580c, #431407)' },
        ],
      },
    ],
  },
  {
    id: 'ESTACION_02 :: MODELADO_3D_ARCHVIZ',
    tag: 'ESTACIÓN 02 / 04',
    title: 'Modelado 3D & ArchViz',
    desc: 'Personajes, props, CAD y visualización arquitectónica fotorrealista.',
    color: 0x3b82f6,
    projects: [
      {
        name: 'Visualización Arquitectónica & Producto',
        detail: 'Renders fotorrealistas de interiores y diseño de producto con materiales PBR procedurales e iluminación natural.',
        tags: 'Blender · Maya · Substance Painter · CAD',
        disciplines: ['ARCHVIZ', '3D MODELING', 'PBR TEXTURING', 'LIGHTING', 'CAD'],
        summary: 'Creación de visualizaciones arquitectónicas y de producto de alta fidelidad, cuidando la precisión geométrica CAD, materiales físicos y composición fotográfica.',
        accentColor: '#1d4ed8',
        repoUrl: 'https://www.behance.net/',
        cards: [
          { tag: '01 / CLAY RENDER', title: 'Topología y Precisión Geométrica', bg: 'linear-gradient(135deg, #60a5fa, #1e3a8a)' },
          { tag: '02 / MATERIALES PBR', title: 'Texturizado en Substance Painter', bg: 'linear-gradient(135deg, #0f172a, #1e293b)' },
          { tag: '03 / RENDER FINAL', title: 'Iluminación Global y Postproceso', bg: 'linear-gradient(135deg, #2563eb, #172554)' },
        ],
      },
      {
        name: 'Personajes y Assets Game-Ready',
        detail: 'Modelado high-poly a low-poly, retopología limpia, mapeado UV y bake de texturas.',
        tags: 'Blender · Maya · Substance Designer',
        disciplines: ['CHARACTER ART', 'RETOPOLOGY', 'UV MAPPING', 'BAKING'],
        summary: 'Pipeline completo de producción 3D para videojuegos y animación: esculpido, retopología optimizada para deformación y texturizado PBR.',
        accentColor: '#2563eb',
        repoUrl: 'https://www.behance.net/',
        cards: [
          { tag: '01 / SCULPT', title: 'Detalle High-Poly y Silueta', bg: 'linear-gradient(135deg, #38bdf8, #0369a1)' },
          { tag: '02 / WIREFRAME', title: 'Retopología y Flujo de Loops', bg: 'linear-gradient(135deg, #111827, #374151)' },
          { tag: '03 / LOOKDEV', title: 'Presentación en Motor en Tiempo Real', bg: 'linear-gradient(135deg, #1d4ed8, #1e1b4b)' },
        ],
      },
    ],
  },
  {
    id: 'ESTACION_03 :: AUDIOVISUAL_MOTION',
    tag: 'ESTACIÓN 03 / 04',
    title: 'Audiovisual & Motion',
    desc: 'Producción integral, dirección, montaje, color y gráficos en movimiento.',
    color: 0x10b981,
    projects: [
      {
        name: 'Producción Audiovisual & Microlearning',
        detail: 'Guionización, dirección de rodaje en campo, edición multicámara, etalonaje y mezcla de sonido.',
        tags: 'Premiere Pro · After Effects · DaVinci',
        disciplines: ['VIDEO PRODUCTION', 'DIRECTING', 'COLOR GRADING', 'SOUND MIX'],
        summary: 'Gestión completa del ciclo audiovisual para piezas educativas y corporativas: desde el guion técnico y rodaje en campo hasta la corrección de color final.',
        accentColor: '#047857',
        repoUrl: 'https://www.behance.net/',
        cards: [
          { tag: '01 / PREPRODUCCIÓN', title: 'Guionización y Dirección en Campo', bg: 'linear-gradient(135deg, #34d399, #065f46)' },
          { tag: '02 / MONTAJE', title: 'Edición Narrativa y Ritmo', bg: 'linear-gradient(135deg, #141c18, #1f2937)' },
          { tag: '03 / POSTPRODUCCIÓN', title: 'Etalonaje y Mezcla de Audio', bg: 'linear-gradient(135deg, #059669, #064e3b)' },
        ],
      },
      {
        name: 'Motion Graphics & Composición VFX',
        detail: 'Animación tipográfica, integración 3D en video real y piezas publicitarias dinámicas.',
        tags: 'After Effects · Blender · Illustrator',
        disciplines: ['MOTION DESIGN', '2D/3D INTEGRATION', 'VFX', 'ART DIRECTION'],
        summary: 'Diseño de sistemas gráficos animados e integración de elementos tridimensionales para campañas digitales y contenido audiovisual.',
        accentColor: '#059669',
        repoUrl: 'https://www.behance.net/',
        cards: [
          { tag: '01 / STORYBOARD', title: 'Dirección de Arte y Estilo Visual', bg: 'linear-gradient(135deg, #10b981, #064e3b)' },
          { tag: '02 / ANIMACIÓN', title: 'Keyframing y Curvas de Movimiento', bg: 'linear-gradient(135deg, #090d16, #1e293b)' },
          { tag: '03 / COMPOSITING', title: 'Integración 3D y Acabado Final', bg: 'linear-gradient(135deg, #047857, #022c22)' },
        ],
      },
    ],
  },
  {
    id: 'ESTACION_04 :: WEB_UX_UI',
    tag: 'ESTACIÓN 04 / 04',
    title: 'Desarrollo Web & UX/UI',
    desc: 'Diseño de interfaces intuitivas y desarrollo front-end interactivo.',
    color: 0x8b5cf6,
    projects: [
      {
        name: 'Portafolio Interactivo 3D (WebGL)',
        detail: 'Desarrollo front-end desde cero combinando Three.js, animación por scroll y diseño responsivo.',
        tags: 'HTML5 · CSS3 · JavaScript · Three.js · Vite',
        disciplines: ['CREATIVE DEV', 'THREE.JS', 'WEBGL', 'FRONT-END', 'UX MOTION'],
        summary: 'Arquitectura web que fusiona navegación espacial en 3D con una presentación editorial clara, permitiendo explorar múltiples disciplinas sin fricción.',
        accentColor: '#5b21b6',
        repoUrl: 'https://github.com/Cronjo/Cronjo.github.io',
        cards: [
          { tag: '01 / ARQUITECTURA 3D', title: 'Escena Interactiva en Three.js', bg: 'linear-gradient(135deg, #a78bfa, #4c1d95)' },
          { tag: '02 / SCROLLYTELLING', title: 'Transición de Cámara y Pantalla CRT', bg: 'linear-gradient(135deg, #18181b, #2e1065)' },
          { tag: '03 / CI/CD', title: 'Despliegue Automatizado en GitHub Pages', bg: 'linear-gradient(135deg, #7c3aed, #3b0764)' },
        ],
      },
      {
        name: 'Diseño UX/UI para Apps Móviles y Web',
        detail: 'Arquitectura de información, wireframes, sistemas de diseño y prototipos navegables centrados en el usuario.',
        tags: 'Figma · Design Thinking · Front-End',
        disciplines: ['UX DESIGN', 'UI DESIGN', 'DESIGN SYSTEMS', 'PROTOTYPING'],
        summary: 'Diseño de productos digitales centrados en la usabilidad, accesibilidad y consistencia visual desde la investigación hasta la implementación web.',
        accentColor: '#6d28d9',
        repoUrl: 'https://www.behance.net/',
        cards: [
          { tag: '01 / RESEARCH & UX', title: 'Flujos de Usuario y Wireframing', bg: 'linear-gradient(135deg, #c084fc, #581c87)' },
          { tag: '02 / UI SYSTEM', title: 'Componentes Escalables y Tipografía', bg: 'linear-gradient(135deg, #111827, #1f2937)' },
          { tag: '03 / RESPONSIVE', title: 'Adaptación Móvil y Web Accesible', bg: 'linear-gradient(135deg, #8b5cf6, #4c1d95)' },
        ],
      },
    ],
  },
]

// 1. Escena, Cámara y Renderizador
const container = document.getElementById('canvas-container')
const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100)
camera.position.set(6.2, 4.6, 6.2)

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
container.appendChild(renderer.domElement)

// 2. Iluminación
scene.add(new THREE.AmbientLight(0xffffff, 1.35))
const dirLight = new THREE.DirectionalLight(0xffffff, 1.4)
dirLight.position.set(6, 10, 5)
dirLight.castShadow = true
dirLight.shadow.mapSize.set(1024, 1024)
scene.add(dirLight)

// 3. Cubículo de 4 cuadrantes
const cubicleGroup = new THREE.Group()
cubicleGroup.position.y = -0.35
scene.add(cubicleGroup)

const wallMat = new THREE.MeshStandardMaterial({ color: 0xa1a1aa, roughness: 0.85 })
const deskMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f6, roughness: 0.4 })
const darkMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.5 })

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

const monitorAnchors = []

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

  const monitorGroup = new THREE.Group()
  monitorGroup.position.set(1.12, 1.04, 0.46)
  monitorGroup.rotation.y = 0.35

  const monitorBody = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.5, 0.36), deskMat)
  monitorBody.castShadow = true
  monitorGroup.add(monitorBody)

  const screenMat = new THREE.MeshStandardMaterial({
    color: station.color,
    emissive: station.color,
    emissiveIntensity: 0.5,
  })
  const screenMesh = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.38, 0.02), screenMat)
  screenMesh.position.set(0, 0, 0.185)
  monitorGroup.add(screenMesh)

  const lookPoint = new THREE.Object3D()
  lookPoint.position.set(0, 0, 0.18)
  monitorGroup.add(lookPoint)

  const camPoint = new THREE.Object3D()
  camPoint.position.set(0, 0.02, 0.95)
  monitorGroup.add(camPoint)

  monitorAnchors.push({ lookPoint, camPoint })
  quadrant.add(monitorGroup)

  const chairMat = new THREE.MeshStandardMaterial({ color: station.color, roughness: 0.45 })
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.1, 0.52), chairMat)
  seat.position.set(1.32, 0.48, 1.38)
  seat.rotation.y = -0.35
  seat.castShadow = true
  quadrant.add(seat)

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.62, 0.1), chairMat)
  backrest.position.set(1.4, 0.82, 1.6)
  backrest.rotation.y = -0.35
  backrest.castShadow = true
  quadrant.add(backrest)

  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.45), darkMat)
  leg.position.set(1.32, 0.24, 1.38)
  quadrant.add(leg)

  cubicleGroup.add(quadrant)
})

// 4. Controles de órbita
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true
controls.dampingFactor = 0.06
controls.enableZoom = false
controls.enablePan = false
controls.minPolarAngle = Math.PI / 3.2
controls.maxPolarAngle = Math.PI / 2.6

// 5. Lógica de estados, Monitor y Micrositio del Proyecto
let activeIndex = -1
let lockedStationIndex = 0
let targetOrbitAngle = null
let scrollProgress = 0
let isProjectOpen = false

const scrollTrack = document.getElementById('scroll-track')
const hudTag = document.getElementById('hud-tag')
const hudTitle = document.getElementById('hud-title')
const hudDesc = document.getElementById('hud-desc')
const rotButtons = document.querySelectorAll('.rot-btn')
const crtTabs = document.querySelectorAll('.crt-tab')
const crtPath = document.getElementById('crt-path')
const crtContent = document.getElementById('crt-content')
const monitorOverlay = document.getElementById('monitor-overlay')
const megaHeader = document.getElementById('mega-header')
const introCopy = document.getElementById('intro-copy')
const stationHud = document.getElementById('station-hud')
const toolsBar = document.getElementById('tools-bar')
const topNav = document.querySelector('.top-nav')

// Elementos del micrositio plano del proyecto
const projectShowcase = document.getElementById('project-showcase')
const showcaseTitle = document.getElementById('showcase-title')
const showcaseDisciplines = document.getElementById('showcase-disciplines')
const showcaseSummary = document.getElementById('showcase-summary')
const showcaseCta = document.getElementById('showcase-cta')
const showcaseGallery = document.getElementById('showcase-gallery')

function getMonitorEndScroll() {
  // Punto exacto en píxeles donde termina la pista 3D (justo frente al monitor)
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

  // Mostramos el micrositio y hacemos scroll suave hacia él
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
  crtPath.textContent = `CRONJO-OS v1.0 :: ${data.id}`

  crtContent.innerHTML = data.projects
    .map(
      (proj, projIdx) => `
      <article class="project-item" data-proj-idx="${projIdx}">
        <div>
          <h4>&gt; ${proj.name}</h4>
          <p>${proj.detail}</p>
          <div class="project-tags">[STACK: ${proj.tags}]</div>
        </div>
        <span class="open-case-badge">ABRIR ↗</span>
      </article>
    `
    )
    .join('')

  // Conectar clic de cada proyecto dentro de la terminal con el micrositio plano
  crtContent.querySelectorAll('.project-item').forEach((item) => {
    item.addEventListener('click', () => {
      const pIdx = Number(item.dataset.projIdx)
      openProjectShowcase(data.projects[pIdx])
    })
  })

  rotButtons.forEach((btn, i) => btn.classList.toggle('active', i === index))
  crtTabs.forEach((tab, i) => tab.classList.toggle('active', i === index))
}

function getClosestStationIndex(camPosition) {
  scene.updateMatrixWorld()
  let closestIdx = 0
  let minDistance = Infinity
  const probe = new THREE.Vector3()

  monitorAnchors.forEach((anchor, idx) => {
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

crtTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const idx = Number(tab.dataset.station)
    rotateToStation(idx)
    renderStationData(idx)
  })
})

document.getElementById('nav-projects').addEventListener('click', (e) => {
  e.preventDefault()
  window.scrollTo({ top: getMonitorEndScroll(), behavior: 'smooth' })
})

document.getElementById('crt-exit').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

document.getElementById('back-to-monitor').addEventListener('click', () => {
  window.scrollTo({ top: getMonitorEndScroll(), behavior: 'smooth' })
})

controls.addEventListener('start', () => {
  targetOrbitAngle = null
})

// 6. Control estricto por Scroll (Cubículo <-> Monitor <-> Micrositio Proyecto)
window.addEventListener('scroll', () => {
    const monitorEnd = getMonitorEndScroll()
    scrollProgress = monitorEnd > 0 ? Math.min(Math.max(window.scrollY / monitorEnd, 0), 1) : 0

    if (isProjectOpen && window.scrollY <= monitorEnd - 30) {
        isProjectOpen = false
        projectShowcase.classList.add('hidden')
        window.scrollTo({ top: monitorEnd, behavior: 'instant' })
        scrollProgress = 1
    }

    const isZooming = scrollProgress > 0.02
    controls.enabled = !isZooming
    container.style.pointerEvents = isZooming ? 'none' : 'auto'
    stationHud.style.pointerEvents = isZooming ? 'none' : 'auto'

    if (isZooming) {
        targetOrbitAngle = null
    }

    // Desplaza la barra de navegación hacia arriba ocupando el hueco del título gigante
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

    if (scrollProgress > 0.88) {
        monitorOverlay.classList.add('visible')
        monitorOverlay.setAttribute('aria-hidden', 'false')
    } else {
        monitorOverlay.classList.remove('visible')
        monitorOverlay.setAttribute('aria-hidden', 'true')
    }
})

const orbitCamPos = new THREE.Vector3(6.2, 4.6, 6.2)
const orbitTarget = new THREE.Vector3(0, 0, 0)
const tempCamWorld = new THREE.Vector3()
const tempLookWorld = new THREE.Vector3()

// 7. Bucle de animación
function animate() {
  requestAnimationFrame(animate)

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
  monitorAnchors[lockedStationIndex].camPoint.getWorldPosition(tempCamWorld)
  monitorAnchors[lockedStationIndex].lookPoint.getWorldPosition(tempLookWorld)

  camera.position.lerpVectors(orbitCamPos, tempCamWorld, t)
  const currentLook = new THREE.Vector3().lerpVectors(orbitTarget, tempLookWorld, t)
  camera.lookAt(currentLook)

  renderer.render(scene, camera)
}

renderStationData(0)
animate()

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})