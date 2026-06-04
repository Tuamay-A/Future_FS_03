import { useEffect } from 'react'
import './SizeGuide.css'

const JACKETS = [
  { size: 'XS', chest: '84–88', waist: '72–76', eu: '44' },
  { size: 'S',  chest: '88–92', waist: '76–80', eu: '46' },
  { size: 'M',  chest: '92–96', waist: '80–84', eu: '48' },
  { size: 'L',  chest: '96–102',waist: '84–90', eu: '50' },
  { size: 'XL', chest: '102–108',waist:'90–96', eu: '52' },
  { size: 'XXL',chest: '108–116',waist:'96–104',eu: '54' },
  { size: '3XL',chest: '116–124',waist:'104–112',eu:'56' },
]

const TROUSERS = [
  { size: 'XS', waist: '68–72', hip: '88–92',  eu: '44' },
  { size: 'S',  waist: '72–76', hip: '92–96',  eu: '46' },
  { size: 'M',  waist: '76–82', hip: '96–102', eu: '48' },
  { size: 'L',  waist: '82–88', hip: '102–108',eu: '50' },
  { size: 'XL', waist: '88–94', hip: '108–114',eu: '52' },
  { size: 'XXL',waist: '94–102',hip: '114–122',eu: '54' },
  { size: '3XL',waist: '102–110',hip:'122–130',eu: '56' },
]

const SHIRTS = [
  { size: 'XS', chest: '80–84', collar: '36–37', eu: 'S' },
  { size: 'S',  chest: '84–88', collar: '37–38', eu: 'M' },
  { size: 'M',  chest: '88–94', collar: '38–39', eu: 'L' },
  { size: 'L',  chest: '94–100',collar: '40–41', eu: 'XL' },
  { size: 'XL', chest: '100–106',collar:'41–42', eu: 'XXL' },
  { size: 'XXL',chest: '106–114',collar:'42–43', eu: '3XL' },
]

const SHOES = [
  { eu: '39', uk: '6',   us: '7',   cm: '25.0' },
  { eu: '40', uk: '6.5', us: '7.5', cm: '25.5' },
  { eu: '41', uk: '7',   us: '8',   cm: '26.0' },
  { eu: '42', uk: '8',   us: '9',   cm: '26.7' },
  { eu: '43', uk: '9',   us: '10',  cm: '27.3' },
  { eu: '44', uk: '10',  us: '11',  cm: '28.0' },
  { eu: '45', uk: '11',  us: '12',  cm: '28.6' },
  { eu: '46', uk: '12',  us: '13',  cm: '29.3' },
]

export default function SizeGuide({ open, onClose }) {
  // close on Escape
  useEffect(() => {
    if (!open) return
    const handle = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [open, onClose])

  // lock body scroll
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div className="sg-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Size Guide">
      <div className="sg-modal" onClick={(e) => e.stopPropagation()}>
        <div className="sg-header">
          <h2 className="sg-title">📏 Size Guide</h2>
          <button className="sg-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="sg-body">
          <p className="sg-note">All measurements in centimetres (cm). When between sizes, go up.</p>

          <div className="sg-section">
            <h3 className="sg-section-title">Jackets &amp; Blazers</h3>
            <div className="sg-table-wrap">
              <table className="sg-table">
                <thead>
                  <tr><th>Size</th><th>Chest (cm)</th><th>Waist (cm)</th><th>EU</th></tr>
                </thead>
                <tbody>
                  {JACKETS.map(r => (
                    <tr key={r.size}><td>{r.size}</td><td>{r.chest}</td><td>{r.waist}</td><td>{r.eu}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="sg-section">
            <h3 className="sg-section-title">Trousers &amp; Jeans</h3>
            <div className="sg-table-wrap">
              <table className="sg-table">
                <thead>
                  <tr><th>Size</th><th>Waist (cm)</th><th>Hip (cm)</th><th>EU</th></tr>
                </thead>
                <tbody>
                  {TROUSERS.map(r => (
                    <tr key={r.size}><td>{r.size}</td><td>{r.waist}</td><td>{r.hip}</td><td>{r.eu}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="sg-section">
            <h3 className="sg-section-title">Shirts</h3>
            <div className="sg-table-wrap">
              <table className="sg-table">
                <thead>
                  <tr><th>Size</th><th>Chest (cm)</th><th>Collar (cm)</th><th>EU</th></tr>
                </thead>
                <tbody>
                  {SHIRTS.map(r => (
                    <tr key={r.size}><td>{r.size}</td><td>{r.chest}</td><td>{r.collar}</td><td>{r.eu}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="sg-section">
            <h3 className="sg-section-title">Shoes</h3>
            <div className="sg-table-wrap">
              <table className="sg-table">
                <thead>
                  <tr><th>EU</th><th>UK</th><th>US</th><th>Length (cm)</th></tr>
                </thead>
                <tbody>
                  {SHOES.map(r => (
                    <tr key={r.eu}><td>{r.eu}</td><td>{r.uk}</td><td>{r.us}</td><td>{r.cm}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
