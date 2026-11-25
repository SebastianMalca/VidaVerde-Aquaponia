import { useState } from 'react'
import Icon from './Icons'
import SectionHead from './SectionHead'

export const AQUAPONICS_STEPS = [
  {
    id: 1,
    title: '1. Los peces y generación de materia orgánica',
    shortTitle: 'Pecera',
    badge: 'Paso 01 · Pecera y excreción',
    description:
      'Los peces conviven en el estanque donde se alimentan y defecan de forma natural. Sus heces caen inicialmente al fondo del sustrato, donde la corriente hidráulica las arrastra hacia el drenaje de fondo para ser succionadas hacia las tuberías.',
    highlight: 'Desechos biológicos de los peces arrastrados desde el fondo hacia las tuberías.',
  },
  {
    id: 2,
    title: '2. Filtro mecánico y retención de sólidos',
    shortTitle: 'Filtro mecánico',
    badge: 'Paso 02 · Filtración física',
    description:
      'Dentro de las tuberías, el flujo ingresa a la cámara de filtración mecánica. Mallas y esponjas retienen las partículas sólidas gruesas (heces grandes y restos de comida), acumulándolas para evitar que obstruyan el sistema.',
    highlight: 'Retención de sólidos pesados · Paso libre para agua con nutrientes solubles.',
  },
  {
    id: 3,
    title: '3. Filtro biológico y nitrificación bacteriana',
    shortTitle: 'Filtro biológico',
    badge: 'Paso 03 · Biofiltración',
    description:
      'El agua atraviesa biobolas colonizadas por bacterias benéficas (Nitrosomonas y Nitrobacter). Estos microorganismos transforman el amoníaco tóxico primero en nitritos y luego en nitratos, el abono natural que nutre a las plantas.',
    highlight: 'Conversión bioquímica: Amoníaco (NH₃) → Nitritos (NO₂⁻) → Nitratos (NO₃⁻).',
  },
  {
    id: 4,
    title: '4. Bomba de agua y elevación vertical',
    shortTitle: 'Bomba de agua',
    badge: 'Paso 04 · Bombeo hidráulico',
    description:
      'El agua enriquecida en nitratos llega a la estación de bombeo. Una bomba sumergible con rotor centrífugo impulsa y eleva el caudal por una columna vertical hasta la altura de las camas de cultivo hidropónico.',
    highlight: 'Impulso continuo que vence la gravedad hacia el nivel de cultivo.',
  },
  {
    id: 5,
    title: '5. Absorción vegetal y depuración del agua',
    shortTitle: 'Plantas sin suelo',
    badge: 'Paso 05 · Cultivo hidropónico',
    description:
      'Las plantas crecen sobre canaletas o balsas flotantes sin tierra. Sus raíces sumergidas absorben ávidamente los nitratos como fertilizante natural, depurando y clarificando el agua en su totalidad.',
    highlight: 'Bioasimilación radicular: nutrición vegetal activa y purificación total del agua.',
  },
  {
    id: 6,
    title: '6. Retorno de agua limpia y oxigenada a la pecera',
    shortTitle: 'Retorno',
    badge: 'Paso 06 · Circuito cerrado',
    description:
      'El agua, completamente desintoxicada y enriquecida con oxígeno gracias al proceso de las plantas, retorna por gravedad en cascada hacia la pecera, garantizando un ecosistema cerrado, saludable y sustentable.',
    highlight: 'Circuito 100% cerrado: agua limpia y cristalina que devuelve la vida a los peces.',
  },
]

/* ---------- PANTALLA 1: PECERA, MÚLTIPLES PECES Y DESECHOS AL SUELO ---------- */
function ScreenTank() {
  return (
    <div
      className="canvas-screen canvas-screen--tank"
      role="img"
      aria-label="Paso 1: Peces nadando, desechos cayendo al fondo y siendo succionados por la tubería"
    >
      <div className="tank-stage">
        <div className="tank-water-bg" />
        <div className="tank-surface-wave" />

        {/* Burbujas de oxigenación */}
        <div className="tank-bubble tank-bubble--1" />
        <div className="tank-bubble tank-bubble--2" />
        <div className="tank-bubble tank-bubble--3" />
        <div className="tank-bubble tank-bubble--4" />
        <div className="tank-bubble tank-bubble--5" />

        <div className="tank-aerator">
          <span className="tank-aerator__stone" />
        </div>

        {/* Pez 1: Principal (Dead fish.svg) */}
        <div className="tank-fish-wrapper tank-fish-wrapper--primary">
          <img
            src="/assets/dead-fish.svg"
            alt="Pez tilapia principal"
            className="tank-fish-asset"
          />
        </div>

        {/* Pez 2: Secundario mediano */}
        <div className="tank-fish-wrapper tank-fish-wrapper--secondary">
          <img
            src="/assets/dead-fish.svg"
            alt="Pez tilapia secundario"
            className="tank-fish-asset tank-fish-asset--secondary"
          />
        </div>

        {/* Pez 3: Menor profundidad */}
        <div className="tank-fish-wrapper tank-fish-wrapper--tertiary">
          <img
            src="/assets/dead-fish.svg"
            alt="Pez tilapia en el fondo"
            className="tank-fish-asset tank-fish-asset--tertiary"
          />
        </div>

        {/* Desechos orgánicos: Caen primero al suelo y luego son succionados */}
        <div className="tank-waste-particles" aria-hidden="true">
          <span className="waste-floor-blob waste-floor-blob--1" />
          <span className="waste-floor-blob waste-floor-blob--2" />
          <span className="waste-floor-blob waste-floor-blob--3" />
          <span className="waste-floor-blob waste-floor-blob--4" />
          <span className="waste-floor-blob waste-floor-blob--5" />
        </div>

        {/* Suelo / Sustrato del estanque */}
        <div className="tank-substrate">
          <span className="gravel-pebble pebble--1" />
          <span className="gravel-pebble pebble--2" />
          <span className="gravel-pebble pebble--3" />
        </div>

        {/* Drenaje de fondo y tubería de absorción */}
        <div className="tank-drain-assembly">
          <div className="tank-drain-mouth">
            <span className="drain-suction-vortex" />
            <span className="drain-flow-line" />
          </div>
          <div className="tank-pipe-body">
            <div className="tank-pipe-stream">
              <span className="pipe-solid-waste pipe-solid-waste--1" />
              <span className="pipe-solid-waste pipe-solid-waste--2" />
              <span className="pipe-solid-waste pipe-solid-waste--3" />
            </div>
            <span className="tank-pipe-label">TUBERÍA →</span>
          </div>
        </div>

        {/* Insignia explicativa dentro del lienzo (Zona superior) */}
        <div className="canvas-badge canvas-badge--top">
          <span className="status-dot" />
          <span>Paso 1: Peces defecan → Residuos van al fondo → Succión por tubería</span>
        </div>
      </div>
    </div>
  )
}

/* ---------- PANTALLA 2: FILTRO MECÁNICO Y RETENCIÓN FÍSICA ---------- */
function ScreenMechanicalFilter() {
  return (
    <div
      className="canvas-screen canvas-screen--filter"
      role="img"
      aria-label="Paso 2: Filtro mecánico reteniendo heces y residuos sólidos en mallas y esponjas"
    >
      <div className="stage-filter">
        {/* Tubería de entrada izquierda */}
        <div className="filter-inlet">
          <span className="inlet-text">DESDE PECERA</span>
          <div className="inlet-stream">
            <span className="inlet-particle inlet-particle--big1" />
            <span className="inlet-particle inlet-particle--big2" />
            <span className="inlet-particle inlet-particle--sol1" />
            <span className="inlet-particle inlet-particle--sol2" />
          </div>
        </div>

        {/* Cámara principal de filtración */}
        <div className="filter-chamber">
          <div className="filter-chamber__water" />

          {/* Malla metálica / física 1 (Retiene partes muy grandes) */}
          <div className="filter-barrier filter-barrier--mesh">
            <span className="barrier-title">MALLA</span>
            <div className="mesh-lines" />
            {/* Sólidos gruesos atrapados vibrando en la malla */}
            <span className="trapped-solid trapped-solid--1" />
            <span className="trapped-solid trapped-solid--2" />
            <span className="trapped-solid trapped-solid--3" />
          </div>

          {/* Esponja de porosidad fina 2 */}
          <div className="filter-barrier filter-barrier--sponge">
            <span className="barrier-title">ESPONJA</span>
            <div className="sponge-texture" />
            <span className="sponge-sediment sediment--1" />
            <span className="sponge-sediment sediment--2" />
          </div>

          {/* Líneas de agua clarificada atravesando */}
          <div className="filtered-flow-stream">
            <span className="flow-dash flow-dash--1" />
            <span className="flow-dash flow-dash--2" />
            <span className="flow-dash flow-dash--3" />
          </div>

          {/* Bandeja inferior de acumulación de sedimentos */}
          <div className="filter-sludge-trap">
            <span>Sólidos retenidos</span>
          </div>
        </div>

        {/* Tubería de salida derecha */}
        <div className="filter-outlet">
          <div className="outlet-stream">
            <span className="clean-water-line" />
            <span className="clean-water-line" />
          </div>
          <span className="outlet-text">HACIA BIOFILTRO →</span>
        </div>

        <div className="canvas-badge">
          <span className="status-dot status-dot--aqua" />
          <span>Paso 2: Retención física de heces y sólidos gruesos en mallas y esponjas</span>
        </div>
      </div>
    </div>
  )
}

/* ---------- PANTALLA 3: FILTRO BIOLÓGICO Y TRANSFORMACIÓN DE AMONÍACO ---------- */
function ScreenBiologicalFilter() {
  return (
    <div
      className="canvas-screen canvas-screen--bio"
      role="img"
      aria-label="Paso 3: Bacterias nitrificantes en biofiltro transformando amoníaco en nitratos"
    >
      <div className="stage-bio">
        {/* Nota explicativa centrada en la parte superior sobre la cámara de lecho biológico */}
        <div className="bio-microscope-callout bio-microscope-callout--top-center">
          <div className="callout-icon">🦠</div>
          <div className="callout-text">
            <strong>Bacterias Nitrificantes</strong>
            <span>Nitrosomonas y Nitrobacter</span>
          </div>
        </div>

        {/* Tubería de entrada con amoníaco */}
        <div className="bio-inlet">
          <span className="bio-inlet__label">AGUA + AMONÍACO (NH₃)</span>
          <div className="bio-inlet__stream">
            <span className="ammonia-blob blob--1">NH₃</span>
            <span className="ammonia-blob blob--2">NH₃</span>
          </div>
        </div>

        {/* Cámara de lecho biológico con biobolas (distribución completa superior, media e inferior) */}
        <div className="bio-chamber">
          <div className="bio-media-grid">
            {/* Fila superior */}
            <div className="bio-ball bio-ball--1">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>
            <div className="bio-ball bio-ball--2">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>
            <div className="bio-ball bio-ball--3">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>
            <div className="bio-ball bio-ball--4">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>

            {/* Fila intermedia */}
            <div className="bio-ball bio-ball--5">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>
            <div className="bio-ball bio-ball--6">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>
            <div className="bio-ball bio-ball--7">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>
            <div className="bio-ball bio-ball--8">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>

            {/* Fila inferior */}
            <div className="bio-ball bio-ball--9">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>
            <div className="bio-ball bio-ball--10">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>
            <div className="bio-ball bio-ball--11">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>
            <div className="bio-ball bio-ball--12">
              <span className="bacteria-glow" />
              <span className="bio-ball__core" />
            </div>
          </div>

          {/* Partículas transformándose (Amarillo -> Naranja -> Verde Nitratos) */}
          <div className="conversion-zone">
            <span className="transforming-particle trans--1">
              <small>NO₂⁻</small>
            </span>
            <span className="transforming-particle trans--2">
              <small>NO₃⁻</small>
            </span>
            <span className="transforming-particle trans--3">
              <small>NO₃⁻</small>
            </span>
          </div>
        </div>

        {/* Salida rica en nitratos */}
        <div className="bio-outlet">
          <div className="bio-outlet__stream">
            <span className="nitrate-particle np--1">NO₃⁻</span>
            <span className="nitrate-particle np--2">NO₃⁻</span>
          </div>
          <span className="bio-outlet__label">AGUA + NITRATOS →</span>
        </div>

        <div className="canvas-badge">
          <span className="status-dot status-dot--leaf" />
          <span>Paso 3: Microorganismos convierten Amoníaco (tóxico) en Nitratos (nutrientes)</span>
        </div>
      </div>
    </div>
  )
}

/* ---------- PANTALLA 4: BOMBA DE AGUA Y ELEVACIÓN VERTICAL ---------- */
function ScreenPump() {
  return (
    <div
      className="canvas-screen canvas-screen--pump"
      role="img"
      aria-label="Paso 4: Bomba sumergible impulsando y elevando el agua por tres tubos hacia el lecho de cultivo"
    >
      <div className="stage-pump">
        {/* Anotación explicativa en la zona superior izquierda */}
        <div className="canvas-badge canvas-badge--top">
          <span className="status-dot status-dot--aqua" />
          <span>Paso 4: Bomba hidráulica eleva el agua con nitratos hacia las plantas</span>
        </div>

        {/* Depósito inferior donde está la bomba sumergible */}
        <div className="pump-reservoir">
          <div className="submersible-pump">
            <div className="pump-body">
              {/* Rotor centrífugo girando */}
              <div className="pump-impeller">
                <span className="impeller-blade blade--1" />
                <span className="impeller-blade blade--2" />
                <span className="impeller-blade blade--3" />
                <span className="impeller-blade blade--4" />
                <span className="impeller-center" />
              </div>
              <div className="pump-grill">
                <span className="grill-slot" />
                <span className="grill-slot" />
                <span className="grill-slot" />
              </div>
            </div>
            <div className="pump-base" />
            <span className="pump-brand-tag">BOMBA 24V</span>
          </div>

          <div className="water-intake-arrows">
            <span className="intake-arrow intake-arrow--1">⇢</span>
            <span className="intake-arrow intake-arrow--2">⇢</span>
          </div>

          {/* Colector / Distribuidor inferior de salida */}
          <div className="pump-manifold-lower">
            <span className="manifold-branch" />
          </div>
        </div>

        {/* Sistema de 3 tubos verticales de elevación */}
        <div className="pump-triple-risers" aria-label="Tres columnas verticales de elevación de agua">
          {/* Tubo 1 */}
          <div className="riser-pipe riser-pipe--1">
            <div className="riser-water-surge" />
            <span className="surge-bubble surge-bubble--1" />
            <span className="surge-arrow surge-arrow--1">↑</span>
            <span className="pipe-number-tag">01</span>
          </div>

          {/* Tubo 2 */}
          <div className="riser-pipe riser-pipe--2">
            <div className="riser-water-surge riser-water-surge--alt" />
            <span className="surge-bubble surge-bubble--2" />
            <span className="surge-arrow surge-arrow--2">↑</span>
            <span className="pipe-number-tag">02</span>
          </div>

          {/* Tubo 3 */}
          <div className="riser-pipe riser-pipe--3">
            <div className="riser-water-surge" />
            <span className="surge-bubble surge-bubble--3" />
            <span className="surge-arrow surge-arrow--3">↑</span>
            <span className="pipe-number-tag">03</span>
          </div>

          <div className="elevation-indicator">
            <span className="elevation-line" />
            <span className="elevation-label">ELEVACIÓN A PLANTAS ↑</span>
          </div>
        </div>

        {/* Abstracción visual del lecho de cultivo receptor con plantas */}
        <div className="growbed-abstraction">
          
        </div>
      </div>
    </div>
  )
}

/* ---------- PANTALLA 5: PLANTAS SIN SUELO Y ABSORCIÓN RADICULAR ---------- */
function ScreenHydroponics() {
  return (
    <div
      className="canvas-screen canvas-screen--plants"
      role="img"
      aria-label="Paso 5: Plantas hidropónicas sin suelo cuyas raíces absorben nitratos y limpian el agua"
    >
      <div className="stage-hydro">
        {/* Anotación explicativa en la zona superior izquierda */}
        <div className="canvas-badge canvas-badge--top">
          <span className="status-dot status-dot--leaf" />
          <span>Paso 5: Las raíces absorben nitratos (fertilizante) y dejan el agua limpia</span>
        </div>

        {/* Soporte o balsa flotante (sin suelo) */}
        <div className="hydro-raft">
          <span className="raft-label">BALSA DE CULTIVO (SIN TIERRA)</span>
        </div>

        {/* Plantas frondosas en la superficie */}
        <div className="hydro-plants-row">
          <div className="hydro-plant plant--1">
            <div className="plant-leaves">
              <span className="leaf leaf--left" />
              <span className="leaf leaf--center" />
              <span className="leaf leaf--right" />
            </div>
            {/* Raíces sumergidas absorbiendo */}
            <div className="plant-roots roots--1">
              <span className="root-strand root-strand--1" />
              <span className="root-strand root-strand--2" />
              <span className="root-strand root-strand--3" />
              <span className="root-pulse pulse--1" />
            </div>
          </div>

          <div className="hydro-plant plant--2">
            <div className="plant-leaves plant-leaves--big">
              <span className="leaf leaf--left" />
              <span className="leaf leaf--center" />
              <span className="leaf leaf--right" />
            </div>
            <div className="plant-roots roots--2">
              <span className="root-strand root-strand--1" />
              <span className="root-strand root-strand--2" />
              <span className="root-strand root-strand--3" />
              <span className="root-pulse pulse--2" />
            </div>
          </div>

          <div className="hydro-plant plant--3">
            <div className="plant-leaves">
              <span className="leaf leaf--left" />
              <span className="leaf leaf--center" />
              <span className="leaf leaf--right" />
            </div>
            <div className="plant-roots roots--3">
              <span className="root-strand root-strand--1" />
              <span className="root-strand root-strand--2" />
              <span className="root-strand root-strand--3" />
              <span className="root-pulse pulse--3" />
            </div>
          </div>
        </div>

        {/* Flujo de agua purificándose a través de las raíces */}
        <div className="hydro-channel">
          <div className="water-gradient-purification" />
          {/* Nitratos entrando por la izquierda */}
          <span className="channel-nitrate cn--1">NO₃⁻</span>
          <span className="channel-nitrate cn--2">NO₃⁻</span>
          <span className="channel-nitrate cn--3">NO₃⁻</span>

          {/* El agua sale ultra pura por la derecha */}
          <div className="pure-water-outflow">
            <span className="pure-sparkle ps--1">✨</span>
            <span className="pure-sparkle ps--2">✨</span>
            <span className="pure-label">AGUA PURIFICADA</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- PANTALLA 6: RETORNO DE AGUA LIMPIA A LA PECERA ---------- */
function ScreenReturn() {
  return (
    <div
      className="canvas-screen canvas-screen--return"
      role="img"
      aria-label="Paso 6: Agua purificada retornando en cascada oxigenada a la pecera, cerrando el ciclo"
    >
      <div className="stage-return">
        {/* Iluminación de fondo suave y difuminada */}
        <div className="stage-return__glow" />

        {/* Tubería superior de retorno centrada */}
        <div className="return-spout">
          <div className="spout-pipe">
            <span className="spout-text">RETORNO PURIFICADO</span>
          </div>
          {/* Chorro o cascada suave de agua cristalina centrado bajo el tubo */}
          <div className="waterfall-cascade">
            <span className="water-stream-line wsl--1" />
            <span className="water-stream-line wsl--2" />
            <span className="water-stream-line wsl--3" />
            <span className="water-droplet wd--1" />
            <span className="water-droplet wd--2" />
          </div>
        </div>

        {/* Estanque receptor con superficie continua de agua cristalina */}
        <div className="return-pond">
          <div className="pond-surface-wave" />
          <div className="pond-water-pure" />

          {/* Ondas concéntricas donde cae el chorro */}
          <div className="splash-ripples">
            <span className="ripple-ring rr--1" />
            <span className="ripple-ring rr--2" />
            <span className="ripple-ring rr--3" />
          </div>

          {/* Peces felices nadando en agua 100% limpia */}
          <div className="return-fish-group">
            <div className="return-fish return-fish--1">
              <img
                src="/assets/dead-fish.svg"
                alt="Pez en agua limpia"
                className="tank-fish-asset"
              />
            </div>
            <div className="return-fish return-fish--2">
              <img
                src="/assets/dead-fish.svg"
                alt="Pez en agua limpia"
                className="tank-fish-asset tank-fish-asset--secondary"
              />
            </div>
          </div>

          <div className="pond-bubbles">
            <span className="clean-bubble cb--1" />
            <span className="clean-bubble cb--2" />
            <span className="clean-bubble cb--3" />
          </div>

          {/* Sello de circuito cerrado */}
          <div className="closed-loop-seal">
            <span className="seal-icon">🔄</span>
            <strong>Circuito 100% Cerrado</strong>
            <small>Cero desperdicio · Ciclo continuo</small>
          </div>
        </div>

        <div className="canvas-badge">
          <span className="status-dot status-dot--aqua" />
          <span>Paso 6: El agua limpia y oxigenada regresa a la pecera cerrando el ciclo</span>
        </div>
      </div>
    </div>
  )
}

/* ---------- COMPONENTE PRINCIPAL DEL VISUALIZADOR ---------- */
export default function CycleSection() {
  const [activeStep, setActiveStep] = useState(0)

  const current = AQUAPONICS_STEPS[activeStep]
  const isFirst = activeStep === 0
  const isLast = activeStep === AQUAPONICS_STEPS.length - 1

  function handlePrev() {
    if (!isFirst) {
      setActiveStep((prev) => prev - 1)
    }
  }

  function handleNext() {
    if (!isLast) {
      setActiveStep((prev) => prev + 1)
    }
  }

  return (
    <section className="section" id="acuaponeria">
      <span id="ciclo" style={{ position: 'relative', top: '-110px' }} aria-hidden="true" />
      <SectionHead
        eyebrow="Proceso de Acuaponería"
        title="El ciclo interactivo paso a paso"
        description="Explora cómo el ecosistema autosustentable conecta la vida acuática con la producción vegetal mediante un circuito biológico y mecánico continuo."
      />

      <div className="aquaponics-viewer">
        {/* Barra superior de pasos interactiva */}
        <div className="aquaponics-viewer__nav" role="tablist" aria-label="Pasos de acuaponería">
          {AQUAPONICS_STEPS.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={`aquaponics-viewer__step-btn ${
                activeStep === idx ? 'aquaponics-viewer__step-btn--active' : ''
              }`}
              onClick={() => setActiveStep(idx)}
            >
              <span className="step-num">0{step.id}</span>
              <span className="step-title">{step.shortTitle}</span>
            </button>
          ))}
        </div>

        {/* Escenario visual y panel explicativo */}
        <div className="aquaponics-viewer__stage">
          {/* Lienzo con la pantalla activa */}
          <div className="aquaponics-viewer__canvas">
            {activeStep === 0 && <ScreenTank />}
            {activeStep === 1 && <ScreenMechanicalFilter />}
            {activeStep === 2 && <ScreenBiologicalFilter />}
            {activeStep === 3 && <ScreenPump />}
            {activeStep === 4 && <ScreenHydroponics />}
            {activeStep === 5 && <ScreenReturn />}
          </div>

          {/* Tarjeta de información del paso */}
          <div className="aquaponics-viewer__info">
            <span className="pill pill--leaf">{current.badge}</span>
            <h3>{current.title}</h3>
            <p className="aquaponics-viewer__desc">{current.description}</p>
            <div className="aquaponics-viewer__highlight">
              <Icon name="check" size={16} />
              <span>{current.highlight}</span>
            </div>

            {/* Controles Atrás / Siguiente */}
            <div className="aquaponics-viewer__controls">
              <button
                type="button"
                className="btn btn--ghost btn--small"
                onClick={handlePrev}
                disabled={isFirst}
                aria-label="Paso anterior"
              >
                <Icon name="arrowLeft" size={15} />
                Atrás
              </button>

              <span className="aquaponics-viewer__counter">
                <strong>0{activeStep + 1}</strong> / 0{AQUAPONICS_STEPS.length}
              </span>

              <button
                type="button"
                className="btn btn--primary btn--small"
                onClick={handleNext}
                disabled={isLast}
                aria-label="Paso siguiente"
              >
                Siguiente
                <Icon name="arrowRight" size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
