import { useState } from 'react'
import { videoChapters } from '../data/aquaponics'
import Icon from './Icons'

const VIDEO_SRC =
  (import.meta.env.VITE_VIDEO_URL || '').trim() || '/video/aquaponics.mp4'

export default function VideoSection() {
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  function handlePlay() {
    setFailed(false)
    setPlaying(true)
  }

  function handleError() {
    setFailed(true)
    setPlaying(false)
  }

  return (
    <section className="section" id="video">
      <div className="video-panel">
        <div className="video-panel__text">
          <span className="eyebrow">El proyecto en video</span>
          <h2>Mira cómo funciona el sistema</h2>
          <p>
            Un recorrido por el invernadero: la conexión entre estanque, biofiltro y camas de
            cultivo, y cómo los sensores nos ayudan a tomar mejores decisiones.
          </p>

          <ul className="chapter-list">
            {videoChapters.map((chapter, index) => (
              <li key={chapter.title}>
                <span className="chapter-list__num">0{index + 1}</span>
                <div>
                  <strong>{chapter.title}</strong>
                  <span>{chapter.description}</span>
                </div>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="btn btn--cream"
            onClick={handlePlay}
            disabled={playing || failed}
          >
            <Icon name={playing ? 'pause' : 'play'} size={14} />
            {failed ? 'Video no disponible' : playing ? 'Reproduciendo…' : 'Reproducir video'}
          </button>
        </div>

        <div className="video-frame">
          {failed ? (
            <div className="video-fallback">
              <span className="video-fallback__icon">
                <Icon name="play" size={20} />
              </span>
              <p>El video estará disponible pronto.</p>
              <a className="btn btn--soft btn--small" href="#datos">
                Mientras tanto, ver los datos
              </a>
            </div>
          ) : playing ? (
            <video
              src={VIDEO_SRC}
              poster="/poster.svg"
              controls
              autoPlay
              playsInline
              onError={handleError}
            >
              Tu navegador no puede reproducir este video.
            </video>
          ) : (
            <button
              type="button"
              className="video-poster"
              onClick={handlePlay}
              aria-label="Reproducir video del proyecto"
            >
              <img src="/poster.svg" alt="" />
              <span className="video-poster__overlay" />
              <span className="video-poster__play">
                <span className="play-btn">
                  <Icon name="play" size={26} />
                </span>
              </span>
              <span className="video-poster__caption">
                <Icon name="play" size={12} />
                Reproducir video
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
