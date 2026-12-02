import React, { useState } from 'react';
import ProductModelPreview from '../components/ProductModelPreview';
import { formatPrice, shoes } from '../data/products';
import './ShoeStore.css';

const PART_COMPARE_GROUPS = [
  {
    key: 'upper',
    title: 'Upper & Bagian Depan (Toe Box)',
    match: ['upper', 'toe', 'primeknit', 'kanvas', 'kulit'],
  },
  {
    key: 'branding',
    title: 'Aksen Samping & Identitas Merek',
    match: ['swoosh', 'formstrip', 'stripe', 'stripes', 'sidestripe', 'logo', 'wings'],
  },
  {
    key: 'tongue',
    title: 'Tali & Lidah Sepatu (Laces & Tongue)',
    match: ['tongue', 'laces', 'tali', 'lidah'],
  },
  {
    key: 'midsole',
    title: 'Midsole & Sistem Bantalan',
    match: ['midsole', 'air', 'boost', 'cupsole', 'foxing', 'bantalan'],
  },
  {
    key: 'outsole',
    title: 'Outsole & Pola Tapak Bawah',
    match: ['outsole', 'tapak', 'waffle', 'pivot'],
  },
  {
    key: 'heel',
    title: 'Tumit & Kerah (Heel & Collar)',
    match: ['heel', 'tumit', 'collar', 'kerah', 'tab'],
  },
];

const SPEC_COMPARE_GROUPS = [
  {
    label: 'Tahun Rilis & Latar Belakang',
    keywords: ['tahun', 'rilis', 'inspirasi', 'kategori', 'jenis aset', 'referensi'],
    fallback: (shoe) => (shoe.releaseYear ? `Rilis ${shoe.releaseYear} · ${shoe.category}` : shoe.category),
  },
  {
    label: 'Material Utama (Upper)',
    keywords: ['bahan utama', 'material bodi', 'upper', 'material', 'konstruksi'],
    fallback: (shoe) => shoe.parts?.[0]?.material ?? '—',
  },
  {
    label: 'Midsole & Bantalan',
    keywords: ['bantalan', 'midsole', 'konstruksi sol', 'sol'],
    fallback: (shoe) => findPartByGroup(shoe, PART_COMPARE_GROUPS[3])?.material ?? '—',
  },
  {
    label: 'Outsole & Daya Cengkeram',
    keywords: ['outsole', 'tapak', 'sol bawah', 'sol tapak'],
    fallback: (shoe) => findPartByGroup(shoe, PART_COMPARE_GROUPS[4])?.material ?? '—',
  },
  {
    label: 'Kerah, Lidah & Detail Khas',
    keywords: ['kerah', 'lidah', 'sirkulasi', 'detail', 'sku'],
    fallback: (shoe) => findPartByGroup(shoe, PART_COMPARE_GROUPS[2])?.material ?? '—',
  },
];

function findPartByGroup(shoe, group) {
  const parts = shoe.parts || [];
  return parts.find((part) => {
    const hay = `${part.id} ${part.name}`.toLowerCase();
    return group.match.some((kw) => hay.includes(kw));
  }) || null;
}

function findSpecByGroup(shoe, group) {
  const specs = shoe.specs || [];
  const matched = specs.filter(([label]) => {
    const lower = label.toLowerCase();
    return group.keywords.some((kw) => lower.includes(kw));
  });
  if (matched.length > 0) {
    return matched.map(([, value]) => value).join(' · ');
  }
  return group.fallback(shoe);
}

function CompareShoe({ shoe, onOpenShoe }) {
  const [showModel, setShowModel] = useState(false);
  const [selectedColor, setSelectedColor] = useState(null);

  return (
    <article className="compare-shoe">
      <div className="compare-preview-shell" style={{ '--shoe-accent': shoe.accent }}>
        {showModel ? (
          <>
            <ProductModelPreview
              shoe={shoe}
              className="compare-model"
              interactive
              loading="eager"
              selectedColor={selectedColor}
            />
            <button
              className="compare-mode-toggle"
              type="button"
              onClick={() => setShowModel(false)}
              title="Kembali ke foto produk 2D"
            >
              🖼️ Foto 2D
            </button>
          </>
        ) : (
          <div className="compare-photo-wrap">
            <img
              src={shoe.image}
              alt={shoe.name}
              className="compare-shoe-photo"
              loading="lazy"
            />
            <button
              className="compare-mode-toggle is-3d"
              type="button"
              onClick={() => setShowModel(true)}
              title="Muat dan putar model 3D sepatu ini"
            >
              ↻ Putar Model 3D
            </button>
          </div>
        )}
      </div>

      <div className="compare-shoe-meta-row">
        <p className="store-eyebrow">{shoe.category}</p>
        {shoe.releaseYear && (
          <span className="compare-year-pill">Rilis {shoe.releaseYear}</span>
        )}
      </div>
      <h2>{shoe.name}</h2>
      <p className="compare-tagline">{shoe.tagline}</p>

      <div className="compare-quick-stats">
        <div className="compare-stat-chip">
          <small>Harga</small>
          <strong>{shoe.price ? formatPrice(shoe.price) : 'Belum ditentukan'}</strong>
        </div>
        <div className="compare-stat-chip">
          <small>Varian Warna</small>
          <strong>{shoe.modelColors.length} pilihan</strong>
        </div>
        <div className="compare-stat-chip">
          <small>Ukuran</small>
          <strong>{shoe.sizeRange || 'Lihat detail'}</strong>
        </div>
      </div>

      <div className="compare-color-palette">
        <h3>Uji warna pada model 3D</h3>
        <ul aria-label={`Palet warna model digital ${shoe.name}`}>
          {shoe.modelColors.map((color) => {
            const isSelected = Boolean(
              selectedColor && (
                selectedColor === color ||
                selectedColor.name === color.name ||
                selectedColor.hex === color.hex ||
                selectedColor === color.hex
              )
            );
            const swatchBg = color.accentHex && color.accentHex !== color.hex
              ? `linear-gradient(135deg, ${color.hex} 50%, ${color.accentHex} 50%)`
              : color.hex;

            return (
              <li key={color.name}>
                <button
                  type="button"
                  className={`shoe-color-btn ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => {
                    setShowModel(true);
                    setSelectedColor(isSelected ? null : color);
                  }}
                  aria-pressed={isSelected}
                  title={`Ganti warna ke ${color.name}${color.marketName ? ` (${color.marketName})` : ''}`}
                >
                  <span
                    className="shoe-color-swatch"
                    style={{ background: swatchBg, '--swatch-color': color.hex }}
                  />
                  <span className="shoe-color-info">
                    <span className="shoe-color-name">{color.name}</span>
                    {color.marketName && (
                      <span className="shoe-color-sku">{color.marketName}</span>
                    )}
                  </span>
                  {isSelected && <span className="shoe-color-check" aria-hidden="true">✓</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {onOpenShoe && (
        <button
          type="button"
          className="compare-detail-link-btn"
          onClick={() => onOpenShoe(shoe.id)}
        >
          Buka Halaman Detail {shoe.name} →
        </button>
      )}
    </article>
  );
}

function ShoeComparePage({ leftShoe, rightShoe, onBack, onOpenShoe, onSelectPair }) {
  const changeShoe = (side, id) => {
    if (side === 'left') onSelectPair(id, rightShoe.id);
    else onSelectPair(leftShoe.id, id);
  };

  const swapShoes = () => {
    onSelectPair(rightShoe.id, leftShoe.id);
  };

  // Price comparison calculation
  const hasBothPrices = Boolean(leftShoe.price && rightShoe.price);
  const priceDiff = hasBothPrices ? Math.abs(leftShoe.price - rightShoe.price) : 0;
  let priceComparisonText = 'Bandingkan estimasi harga masing-masing model pada tabel di bawah.';
  if (hasBothPrices) {
    if (priceDiff === 0) {
      priceComparisonText = `Keduanya berada di kelas harga yang sama (${formatPrice(leftShoe.price)}).`;
    } else {
      const cheaper = leftShoe.price < rightShoe.price ? leftShoe : rightShoe;
      const pricier = leftShoe.price < rightShoe.price ? rightShoe : leftShoe;
      priceComparisonText = `${cheaper.name} lebih hemat ${formatPrice(priceDiff)} dibanding ${pricier.name}.`;
    }
  }

  // Year comparison
  const leftYear = parseInt(leftShoe.releaseYear, 10);
  const rightYear = parseInt(rightShoe.releaseYear, 10);
  let eraText = `${leftShoe.category} vs ${rightShoe.category}.`;
  if (!Number.isNaN(leftYear) && !Number.isNaN(rightYear)) {
    const gap = Math.abs(leftYear - rightYear);
    if (gap === 0) {
      eraText = `Dirilis pada tahun yang sama (${leftYear}).`;
    } else {
      const older = leftYear < rightYear ? leftShoe : rightShoe;
      const newer = leftYear < rightYear ? rightShoe : leftShoe;
      eraText = `${older.name} (${Math.min(leftYear, rightYear)}) lebih klasik ${gap} tahun dibanding ${newer.name} (${Math.max(leftYear, rightYear)}).`;
    }
  }

  // Colorway comparison
  const colorCountLeft = leftShoe.modelColors?.length || 0;
  const colorCountRight = rightShoe.modelColors?.length || 0;
  const colorComparisonText = colorCountLeft === colorCountRight
    ? `Sama-sama memiliki ${colorCountLeft} pilihan warna digital.`
    : `${colorCountLeft > colorCountRight ? leftShoe.name : rightShoe.name} punya lebih banyak pilihan warna (${Math.max(colorCountLeft, colorCountRight)} vs ${Math.min(colorCountLeft, colorCountRight)}).`;

  return (
    <main className="shoe-store shoe-compare-page">
      <header className="store-header">
        <button className="store-back-link" type="button" onClick={onBack}>
          ← <span>Koleksi</span>
        </button>
        <a className="store-wordmark" href="/" onClick={(event) => { event.preventDefault(); onBack(); }}>
          <span className="store-mark" aria-hidden="true">N</span>
          <span>AR SOLE <small>STUDIO</small></span>
        </a>
        <span className="store-detail-counter">ADU BANDING</span>
      </header>

      <section className="compare-heading">
        <div className="compare-heading-row">
          <div>
            <p className="store-eyebrow">HEAD-TO-HEAD COMPARISON</p>
            <h1>Adu banding detail<span>.</span></h1>
            <p>
              Bandingkan material upper, sistem bantalan midsole, tapak outsole, hingga ciri khas konstruksi kedua sepatu secara langsung.
            </p>
          </div>
          <button
            type="button"
            className="compare-swap-btn"
            onClick={swapShoes}
            title="Tukar posisi sepatu kiri dan kanan"
          >
            ⇄ Tukar Posisi
          </button>
        </div>
      </section>

      <section className="compare-products" aria-label="Model yang dibandingkan">
        {[['left', leftShoe, rightShoe], ['right', rightShoe, leftShoe]].map(
          ([side, shoe, otherShoe]) => (
            <div className="compare-product-column" key={side}>
              <label className="compare-select-label" htmlFor={`compare-${side}`}>
                Sepatu {side === 'left' ? 'Pertama' : 'Kedua'}
              </label>
              <select
                id={`compare-${side}`}
                value={shoe.id}
                onChange={(event) => changeShoe(side, event.target.value)}
              >
                {shoes.filter((item) => item.id !== otherShoe.id).map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
              <CompareShoe key={shoe.id} shoe={shoe} onOpenShoe={onOpenShoe} />
            </div>
          ),
        )}
      </section>

      {/* 1. Ringkasan Adu Banding Cepat */}
      <section className="compare-verdict-section" aria-labelledby="compare-verdict-title">
        <div className="compare-section-head">
          <p className="store-eyebrow">RINGKASAN PERBEDAAN UTAMA</p>
          <h2 id="compare-verdict-title">Poin adu banding cepat</h2>
        </div>
        <div className="compare-verdict-grid">
          <div className="compare-verdict-card">
            <span className="verdict-icon" aria-hidden="true">💰</span>
            <h3>Selisih Harga</h3>
            <p>{priceComparisonText}</p>
          </div>
          <div className="compare-verdict-card">
            <span className="verdict-icon" aria-hidden="true">🕰️</span>
            <h3>Era & Siluet</h3>
            <p>{eraText}</p>
          </div>
          <div className="compare-verdict-card">
            <span className="verdict-icon" aria-hidden="true">🎨</span>
            <h3>Opsi Warna</h3>
            <p>{colorComparisonText}</p>
          </div>
        </div>
      </section>

      {/* 2. Adu Banding Detail Bagian Konstruksi (Material, Fungsi, Ciri Khas) */}
      <section className="compare-parts-section" aria-labelledby="compare-parts-title">
        <div className="compare-section-head">
          <p className="store-eyebrow">KONSTRUKSI BAGIAN DEMI BAGIAN</p>
          <h2 id="compare-parts-title">Perbandingan detail material & ciri khas</h2>
          <p className="compare-section-sub">
            Lihat perbedaan fungsi, bahan penyusun, dan cara cek detail fisik antara <strong>{leftShoe.name}</strong> dan <strong>{rightShoe.name}</strong>.
          </p>
        </div>

        <div className="compare-parts-list">
          {PART_COMPARE_GROUPS.map((group, idx) => {
            const leftPart = findPartByGroup(leftShoe, group);
            const rightPart = findPartByGroup(rightShoe, group);
            if (!leftPart && !rightPart) return null;

            return (
              <article className="compare-part-row-card" key={group.key}>
                <header className="compare-part-row-header">
                  <span className="compare-part-num">0{idx + 1}</span>
                  <h3>{group.title}</h3>
                </header>
                <div className="compare-part-duel">
                  {[
                    { shoe: leftShoe, part: leftPart, side: 'left' },
                    { shoe: rightShoe, part: rightPart, side: 'right' },
                  ].map(({ shoe, part, side }) => (
                    <div className="compare-part-side" key={side}>
                      <div className="compare-part-shoe-badge">
                        <span>{shoe.name}</span>
                        {part && <small>{part.name}</small>}
                      </div>
                      {part ? (
                        <div className="compare-part-details">
                          <div className="compare-part-detail-block">
                            <span className="detail-label">Fungsi</span>
                            <p>{part.function}</p>
                          </div>
                          <div className="compare-part-detail-block">
                            <span className="detail-label">Material & Bahan</span>
                            <p>{part.material}</p>
                          </div>
                          <div className="compare-part-detail-block is-highlight">
                            <span className="detail-label">Ciri Khas & Cara Cek</span>
                            <p>{part.description}</p>
                          </div>
                        </div>
                      ) : (
                        <p className="compare-part-empty">
                          Bagian ini tidak dipisahkan sebagai hotspot tersendiri pada model {shoe.name}.
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Tabel Spesifikasi Terpadu */}
      <section className="compare-specs" aria-labelledby="compare-specs-title">
        <div className="compare-section-head">
          <p className="store-eyebrow">DATA TEKNIS SEJAJAR</p>
          <h2 id="compare-specs-title">Spesifikasi & karakter produk</h2>
        </div>
        <div className="compare-table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Aspek Perbandingan</th>
                <th scope="col">{leftShoe.name}</th>
                <th scope="col">{rightShoe.name}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Harga Pasar / Referensi</th>
                <td>
                  <strong>{leftShoe.price ? formatPrice(leftShoe.price) : 'Belum ditentukan'}</strong>
                  {leftShoe.priceNote && <small className="table-cell-note">{leftShoe.priceNote}</small>}
                </td>
                <td>
                  <strong>{rightShoe.price ? formatPrice(rightShoe.price) : 'Belum ditentukan'}</strong>
                  {rightShoe.priceNote && <small className="table-cell-note">{rightShoe.priceNote}</small>}
                </td>
              </tr>
              <tr>
                <th scope="row">Rentang Ukuran</th>
                <td>
                  <strong>{leftShoe.sizeRange}</strong>
                  <small className="table-cell-note">{leftShoe.sizeNote}</small>
                </td>
                <td>
                  <strong>{rightShoe.sizeRange}</strong>
                  <small className="table-cell-note">{rightShoe.sizeNote}</small>
                </td>
              </tr>
              <tr>
                <th scope="row">Pilihan Warna</th>
                <td>{leftShoe.modelColors.map((color) => color.name).join(', ')}</td>
                <td>{rightShoe.modelColors.map((color) => color.name).join(', ')}</td>
              </tr>
              <tr>
                <th scope="row">Gambaran Siluet</th>
                <td>{leftShoe.description}</td>
                <td>{rightShoe.description}</td>
              </tr>
              {SPEC_COMPARE_GROUPS.map((group) => (
                <tr key={group.label}>
                  <th scope="row">{group.label}</th>
                  <td>{findSpecByGroup(leftShoe, group)}</td>
                  <td>{findSpecByGroup(rightShoe, group)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Panduan Pengamatan & Karakter Siluet */}
      <section className="compare-guides-section" aria-labelledby="compare-guides-title">
        <div className="compare-section-head">
          <p className="store-eyebrow">POIN PENGAMATAN & KARAKTER</p>
          <h2 id="compare-guides-title">Apa yang membedakan keduanya saat dipakai?</h2>
        </div>
        <div className="compare-guides-grid">
          {[leftShoe, rightShoe].map((shoe) => (
            <div className="compare-guide-card" key={shoe.id}>
              <div className="compare-guide-card-head">
                <span className="store-eyebrow">{shoe.category}</span>
                <h3>{shoe.name}</h3>
              </div>
              <ol className="compare-guide-points">
                {(shoe.learningGuide || []).map((step, i) => (
                  <li key={step.title}>
                    <span className="guide-point-idx">0{i + 1}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <footer className="store-footer">
        <span>AR SOLE STUDIO</span>
        <button type="button" onClick={onBack}>← KEMBALI KE KOLEKSI</button>
      </footer>
    </main>
  );
}

export default ShoeComparePage;
