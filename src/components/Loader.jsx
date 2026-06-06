import { useEffect, useState } from 'react'
import './Loader.css'

export default function Loader({ onDone }) {
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHiding(true), 1600)
    const done  = setTimeout(() => onDone(), 2100)
    return () => { clearTimeout(timer); clearTimeout(done) }
  }, [onDone])

  return (
    <div className={`loader ${hiding ? 'loader--hide' : ''}`}>
      <div className="loader__inner">
        <p className="loader__label">Central City Fashion</p>
        <div className="loader__bar-wrap">
          <div className="loader__bar" />
        </div>
        <p className="loader__sub">Axum · Tigray · Ethiopia</p>
      </div>
    </div>
  )
}
