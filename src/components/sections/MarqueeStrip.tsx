const TEXT =
  '4+ Hackathon Wins ✦ National-Level Winner ✦ IIT Madras ✦ SIMATS ✦ IBM Cybersecurity ✦ Cisco Networking ✦ Google Cloud ✦ Deloitte Cyber Simulation ✦ Mastercard Cybersecurity ✦ Postman Student Expert ✦ '

export default function MarqueeStrip() {
  return (
    <div
      style={{
        background: 'var(--p-dark)',
        padding: '1.1rem 0',
        overflow: 'hidden',
        position: 'relative',
      }}
      aria-label="Achievements marquee"
    >
      <div className="marquee-track" aria-hidden>
        {/* Two copies for seamless loop */}
        <span
          style={{
            whiteSpace: 'nowrap',
            fontSize: '0.82rem',
            fontWeight: 600,
            color: '#F0F6F8',
            letterSpacing: '0.04em',
            paddingRight: '3rem',
          }}
        >
          {TEXT}
        </span>
        <span
          style={{
            whiteSpace: 'nowrap',
            fontSize: '0.82rem',
            fontWeight: 600,
            color: '#F0F6F8',
            letterSpacing: '0.04em',
            paddingRight: '3rem',
          }}
        >
          {TEXT}
        </span>
      </div>
    </div>
  )
}
