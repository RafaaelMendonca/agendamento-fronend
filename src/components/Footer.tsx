export const Footer = () => (
  <footer className="footer">
    <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
      <div style={{ color: 'var(--muted)' }}>
        © {new Date().getFullYear()} Navalha Fina — espaço para inserir sua marca.
      </div>
      <div style={{ display: 'flex', gap: 12, color: 'var(--muted)' }}>
        <span>Seg–Sáb · 08h–20h</span>
        <span>·</span>
        <span>(11) 99999-0000</span>
      </div>
    </div>
  </footer>
)
