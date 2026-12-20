import { useEffect, useState } from 'react'
import { perfil, proyectos, stack } from './data.js'

const ESTADOS = {
  activo: { texto: 'activo', clase: 'ok' },
  'en-desarrollo': { texto: 'en desarrollo', clase: 'wip' },
  terminado: { texto: 'terminado', clase: 'done' },
}

function Escribiendo({ texto }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(texto.length)
    if (n >= texto.length) return
    const t = setTimeout(() => setN(n + 1), 55)
    return () => clearTimeout(t)
  }, [n, texto])
  return (
    <span>
      {texto.slice(0, n)}
      <span className="cursor" aria-hidden="true">▋</span>
    </span>
  )
}

function Nav() {
  return (
    <header className="nav">
      <a href="#inicio" className="logo">
        <span className="prompt">~/</span>ejctecco
      </a>
      <nav>
        <a href="#proyectos">proyectos</a>
        <a href="#stack">stack</a>
        <a href="#contacto">contacto</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <p className="linea-cmd">
        <span className="prompt">$</span> whoami
      </p>
      <h1>{perfil.nombre}</h1>
      <p className="rol">
        <Escribiendo texto={perfil.rol} />
      </p>
      <div className="bio">
        {perfil.bio.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div className="acciones">
        <a className="btn primario" href="#proyectos">Ver proyectos</a>
        <a className="btn" href={perfil.contacto.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  )
}

function Proyecto({ p }) {
  const estado = ESTADOS[p.estado] ?? ESTADOS['en-desarrollo']
  return (
    <article className={`card${p.destacado ? ' destacado' : ''}`}>
      <div className="card-cab">
        <h3>{p.nombre}</h3>
        <span className={`estado ${estado.clase}`}>● {estado.texto}</span>
      </div>
      <p>{p.descripcion}</p>
      {p.puntos.length > 0 && (
        <ul>
          {p.puntos.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      )}
      <div className="tags">
        {p.stack.map((s) => (
          <span key={s} className="tag">{s}</span>
        ))}
      </div>
      {p.repo && (
        <a className="enlace" href={p.repo} target="_blank" rel="noreferrer">
          ver código →
        </a>
      )}
    </article>
  )
}

function Seccion({ id, comando, titulo, children }) {
  return (
    <section id={id} className="seccion">
      <p className="linea-cmd">
        <span className="prompt">$</span> {comando}
      </p>
      <h2>{titulo}</h2>
      {children}
    </section>
  )
}

export default function App() {
  const { github, linkedin, email } = perfil.contacto
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <Seccion id="proyectos" comando="ls ./proyectos" titulo="Proyectos">
          <div className="grid">
            {proyectos.map((p) => (
              <Proyecto key={p.nombre} p={p} />
            ))}
          </div>
        </Seccion>

        <Seccion id="stack" comando="cat stack.txt" titulo="Stack">
          <div className="stack">
            {stack.map((g) => (
              <div key={g.grupo} className="stack-grupo">
                <h3>{g.grupo}</h3>
                <div className="tags">
                  {g.items.map((i) => (
                    <span key={i} className="tag">{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Seccion>

        <Seccion id="contacto" comando="./contacto.sh" titulo="Contacto">
          <p className="texto-contacto">¿Quieres hablar de un proyecto o una oportunidad? Escríbeme.</p>
          <div className="acciones">
            {email && <a className="btn primario" href={`mailto:${email}`}>{email}</a>}
            {linkedin && <a className="btn" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            <a className="btn" href={github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </Seccion>
      </main>
      <footer className="pie">
        <span className="prompt">©</span> {new Date().getFullYear()} {perfil.nombre} · hecho con React + Vite
      </footer>
    </>
  )
}
