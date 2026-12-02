import { X } from 'lucide-react';
import { FULL_SITEMAP } from '../data/catalog';

interface SitemapDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function SitemapDrawer({ open, onClose }: SitemapDrawerProps) {
  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        backgroundColor: 'rgba(5, 5, 7, 0.96)',
        backdropFilter: 'blur(18px)',
        overflowY: 'auto',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Maison Sitemap Navigation"
    >
      <div className="container" style={{ paddingBlock: '2rem 4rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--hairline)',
            paddingBottom: '1.25rem',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <span className="eyebrow">MAISON DIRECTORY</span>
            <h2 className="font-serif" style={{ fontSize: '2rem', fontWeight: 300 }}>
              The One Gemstones &amp; Jewelry
            </h2>
          </div>
          <button
            onClick={onClose}
            className="btn-ghost"
            aria-label="Close navigation menu"
            style={{ padding: '0.6rem 1rem' }}
          >
            <X size={16} /> Close
          </button>
        </div>

        <div className="sitemap-grid">
          {FULL_SITEMAP.map((section) => (
            <div key={section.title}>
              <h3 className="sitemap-col-title">{section.title}</h3>
              <ul className="sitemap-list">
                {section.items.map((item) =>
                  item.accessible ? (
                    <li key={item.label}>
                      <a
                        href={item.anchor || '#top'}
                        onClick={onClose}
                        className="sitemap-link"
                        style={{ color: 'var(--gold-light)' }}
                      >
                        {item.label}
                      </a>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <a
                        href="#/"
                        onClick={(e) => e.preventDefault()}
                        className="sitemap-link"
                      >
                        {item.label}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
