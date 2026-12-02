import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { getBarcodeInfo } from '../data/productBarcodes';
import { encodeCode128B } from '../utils/code128';

function ShoeBarcodeCard({ shoe, onOpenScanner }) {
  const barcode = getBarcodeInfo(shoe.id);
  const [activeTab, setActiveTab] = useState('qr'); // 'qr' | 'barcode'
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [isFullscreenQR, setIsFullscreenQR] = useState(false);

  // Target direct URL to unlock 3D model
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const qrUrl = `${origin}/shoe/${shoe.id}?view=3d`;

  // Real Code 128B encoding of the shoe's SKU (scannable by ZXing / BarcodeDetector)
  const code128 = useMemo(() => encodeCode128B(barcode.sku, 12), [barcode.sku]);

  // Generate real scannable QR Code image
  useEffect(() => {
    let isMounted = true;
    QRCode.toDataURL(qrUrl, {
      width: 260,
      margin: 1.5,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (isMounted) setQrDataUrl(url);
      })
      .catch((err) => {
        console.error('[QRCode error]', err);
      });

    return () => {
      isMounted = false;
    };
  }, [qrUrl]);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(qrUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <div className="shoe-barcode-card">
      <div className="shoe-barcode-head">
        <div className="shoe-barcode-brand">
          <span className="barcode-chip-tag">OFFICIAL SKU</span>
          <strong>{barcode.sku}</strong>
        </div>
        <span className="barcode-status-pill">BARCODE & QR AKTIF</span>
      </div>

      {/* Tabs to toggle between QR Code 3D & Barcode SKU */}
      <div className="barcode-card-tab-nav">
        <button
          type="button"
          className={`barcode-tab-btn ${activeTab === 'qr' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('qr')}
        >
          <span>📱 QR Code 3D</span>
          <small>Scan via HP</small>
        </button>
        <button
          type="button"
          className={`barcode-tab-btn ${activeTab === 'barcode' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('barcode')}
        >
          <span>🏷️ Barcode SKU</span>
          <small>Code 128</small>
        </button>
      </div>

      {/* Display Box */}
      {activeTab === 'qr' ? (
        <div className="shoe-qr-box">
          <div className="shoe-qr-image-wrapper">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR Code 3D untuk ${shoe.name}`}
                className="shoe-qr-real-image"
                onClick={() => setIsFullscreenQR(true)}
                title="Klik untuk memperbesar QR Code"
              />
            ) : (
              <div className="shoe-qr-placeholder">Membuat QR Code…</div>
            )}
            <span className="shoe-qr-scan-hint">Arahkan kamera HP ke sini untuk buka Model 3D</span>
          </div>

          <div className="shoe-qr-tools">
            <button
              type="button"
              className="btn-qr-tool"
              onClick={() => setIsFullscreenQR(true)}
              title="Perbesar QR Code ke layar penuh"
            >
              🔍 Perbesar QR
            </button>
            <button
              type="button"
              className="btn-qr-tool"
              onClick={handleCopyLink}
              title="Salin tautan ke clipboard"
            >
              {copied ? '✓ Link Tersalin!' : '📋 Salin Link 3D'}
            </button>
            {qrDataUrl && (
              <a
                href={qrDataUrl}
                download={`qrcode-3d-${shoe.id}.png`}
                className="btn-qr-tool"
                title="Unduh file gambar QR Code"
              >
                📥 Unduh QR
              </a>
            )}
          </div>
        </div>
      ) : (
        <div className="shoe-barcode-graphic-box">
          <svg
            className="shoe-barcode-svg"
            viewBox={`0 0 ${code128.totalWidth} 76`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={`Barcode Code 128 SKU ${barcode.sku}`}
          >
            <rect width={code128.totalWidth} height="76" fill="#ffffff" />
            <g fill="#0f172a">
              {code128.bars.map((bar, idx) => (
                <rect key={idx} x={bar.x} y="4" width={bar.width} height="52" />
              ))}
            </g>
            <text
              x={code128.totalWidth / 2}
              y="70"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="9"
              fontFamily="monospace"
              letterSpacing="1.5"
              fontWeight="bold"
            >
              {barcode.sku} · {barcode.barcodeNumber}
            </text>
          </svg>
        </div>
      )}

      <div className="shoe-barcode-details">
        <div>
          <span className="shoe-barcode-label">Siluet:</span>
          <strong>{shoe.name}</strong>
        </div>
        <div>
          <span className="shoe-barcode-label">Varian:</span>
          <span>{barcode.colorway}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="shoe-barcode-actions">
        <button
          type="button"
          className="btn-scan-barcode-primary"
          onClick={onOpenScanner}
          title="Pindai barcode produk ini untuk membuka model 3D"
        >
          <span className="btn-icon">📷</span>
          <span>Pindai Barcode untuk Akses Model 3D</span>
        </button>
      </div>

      <div className="shoe-barcode-sku-check">
        <strong>🔍 Cek Keaslian SKU ({barcode.sku}):</strong> Pastikan nomor SKU di stiker box sama persis dengan label di dalam lidah sepatu, font tercetak tajam, dan spasi rapi.
      </div>

      <div className="shoe-barcode-footer-note">
        <small>
          🔒 <strong>Akses 3D Terkunci:</strong> Model 3D interaktif 360° hanya dapat diakses dengan memindai QR Code / Barcode produk ini menggunakan kamera HP Anda.
        </small>
      </div>

      {/* Fullscreen QR Modal */}
      {isFullscreenQR && (
        <div className="qr-fullscreen-modal-backdrop" onClick={() => setIsFullscreenQR(false)}>
          <div className="qr-fullscreen-card" onClick={(e) => e.stopPropagation()}>
            <div className="qr-fullscreen-header">
              <div>
                <span className="barcode-chip-tag">SCAN VIA HP</span>
                <h3>{shoe.name}</h3>
              </div>
              <button
                type="button"
                className="qr-fullscreen-close"
                onClick={() => setIsFullscreenQR(false)}
              >
                ✕
              </button>
            </div>
            <div className="qr-fullscreen-img-box">
              {qrDataUrl && <img src={qrDataUrl} alt={`QR Code ${shoe.name}`} />}
            </div>
            <p className="qr-fullscreen-desc">
              Arahkan kamera HP (Google Lens / Kamera iPhone) ke QR Code di atas untuk membuka <strong>Model 3D {shoe.name}</strong> secara instan.
            </p>
            <div className="qr-fullscreen-actions">
              <button
                type="button"
                className="store-button store-button-dark"
                onClick={handleCopyLink}
              >
                {copied ? '✓ Link Tersalin!' : '📋 Salin Tautan'}
              </button>
              <button
                type="button"
                className="store-button store-button-light"
                onClick={() => setIsFullscreenQR(false)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShoeBarcodeCard;
