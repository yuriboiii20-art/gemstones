import { X } from 'lucide-react';
import type { JewelryPiece } from '../data/catalog';

interface PieceLightboxProps {
  piece: JewelryPiece | null;
  onClose: () => void;
  onInquire: (piece: JewelryPiece) => void;
}

export function PieceLightbox({ piece, onClose, onInquire }: PieceLightboxProps) {
  if (!piece) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        backgroundColor: 'rgba(4, 4, 6, 0.92)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
      }}
      role="dialog"
      aria-modal="true"
      aria-label={piece.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '980px',
          maxHeight: '90vh',
          overflowY: 'auto',
          backgroundColor: 'var(--bg-charcoal)',
          border: '1px solid var(--hairline-gold)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        }}
      >
        <div
          style={{
            backgroundColor: '#050507',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            minHeight: '300px',
          }}
        >
          <img
            src={piece.image}
            alt={piece.title}
            style={{
              maxHeight: '72vh',
              width: '100%',
              objectFit: 'contain',
            }}
          />
        </div>

        <div
          style={{
            padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span className="eyebrow">
              {piece.category} · {piece.chapter}
            </span>
            <button
              onClick={onClose}
              aria-label="Close piece detail"
              style={{ color: 'var(--text-muted)', padding: '0.25rem' }}
            >
              <X size={20} />
            </button>
          </div>

          <h3 className="font-serif" style={{ fontSize: '2.1rem', fontWeight: 300, lineHeight: 1.1 }}>
            {piece.title}
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--gold-light)', letterSpacing: '0.06em' }}>
            {piece.subtitle}
          </p>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.75 }}>
            {piece.story}
          </p>

          <div
            style={{
              borderTop: '1px solid var(--hairline)',
              borderBottom: '1px solid var(--hairline)',
              paddingBlock: '1rem',
              display: 'grid',
              gap: '0.6rem',
              fontSize: '0.82rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{ color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: '0.68rem' }}>
                Gemstones
              </span>
              <span style={{ textAlign: 'right' }}>{piece.gemstonesLabel}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <span style={{ color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: '0.68rem' }}>
                Metalwork
              </span>
              <span style={{ textAlign: 'right' }}>{piece.metal}</span>
            </div>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '0.75rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-luxury"
              onClick={() => onInquire(piece)}
            >
              Inquire About This Piece
            </button>
            <button type="button" className="btn-ghost" onClick={onClose}>
              Return to Gallery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
