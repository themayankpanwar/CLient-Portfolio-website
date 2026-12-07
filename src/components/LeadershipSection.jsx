import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { leaders } from '../data/leadership.js'

function LeaderProfileDialog({ leader, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (leader && !dialog.open) {
      dialog.showModal()
      dialog.querySelector('button')?.focus()
    } else if (!leader && dialog.open) {
      dialog.close()
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape' && dialog.open) {
        event.preventDefault()
        dialog.close()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [leader, onClose])

  return (
    <dialog
      className="leader-dialog"
      ref={dialogRef}
      aria-labelledby="leader-dialog-name"
      aria-describedby="leader-dialog-description"
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      {leader && (
        <div className="leader-dialog__content">
          <button
            className="leader-dialog__close"
            type="button"
            aria-label="Close executive profile"
            onClick={onClose}
          >
            <X aria-hidden="true" size={20} />
          </button>
          <div className="leader-dialog__portrait">
            <img
              src={leader.image}
              alt={leader.alt}
              onError={(event) => {
                event.currentTarget.hidden = true
              }}
            />
          </div>
          <div className="leader-dialog__details">
            <p className="eyebrow eyebrow--gold">Executive leadership</p>
            <h2 id="leader-dialog-name">{leader.name}</h2>
            <p className="leader-dialog__title">{leader.title}</p>
            <p className="leader-dialog__organization">{leader.organization}</p>
            <p className="leader-dialog__note" id="leader-dialog-description">
              Biography and additional profile details have not been provided.
            </p>
          </div>
        </div>
      )}
    </dialog>
  )
}

export default function LeadershipSection() {
  const [selectedLeader, setSelectedLeader] = useState(null)

  return (
    <section
      className="leadership-section section section--dark"
      id="leadership"
      aria-labelledby="leadership-title"
    >
      <div className="site-container">
        <Reveal className="leadership-section__heading">
          <SectionHeading
            titleId="leadership-title"
            eyebrow="Leadership"
            title="Experience to lead. Ambition to build."
            description="Meet the executives guiding RRC ZYVON PRIVATE LIMITED."
            light
          />
        </Reveal>

        <div className="leadership-grid">
          {leaders.map((leader, index) => (
            <Reveal
              className="leader-card"
              key={leader.name}
              delay={index * 0.09}
            >
              <button
                className="leader-card__button"
                type="button"
                aria-haspopup="dialog"
                aria-label={`View profile: ${leader.name}, ${leader.title}`}
                onClick={() => setSelectedLeader(leader)}
              >
                <span className="leader-card__portrait">
                  <img
                    src={leader.image}
                    alt={leader.alt}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.hidden = true
                    }}
                  />
                  <span className="leader-card__open" aria-hidden="true">
                    <ArrowUpRight size={19} />
                  </span>
                </span>
                <span className="leader-card__details">
                  <span className="leader-card__title">{leader.title}</span>
                  <span className="leader-card__name">{leader.name}</span>
                  <span className="leader-card__organization">
                    {leader.organization}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <LeaderProfileDialog
          leader={selectedLeader}
          onClose={() => setSelectedLeader(null)}
        />
      </div>
    </section>
  )
}
