'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import exifr from 'exifr';

function Logo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="410 410 420 420" fill="none" className={className} aria-label="Flipscale">
      <g transform="translate(0,1254) scale(0.1,-0.1)" fill="currentColor" stroke="none">
        <path d="M6890 8200 c-12 -7 -16 -40 -20 -157 l-5 -148 -530 -6 c-499 -5 -535 -7 -611 -27 -363 -95 -682 -326 -896 -649 -133 -199 -227 -424 -187 -448 5 -4 58 22 117 58 287 174 522 267 807 320 115 21 145 22 710 22 l590 0 3 -204 c4 -293 9 -296 238 -138 416 287 820 571 832 585 6 9 12 31 12 49 0 37 26 16 -400 325 -539 390 -594 428 -620 428 -14 0 -32 -5 -40 -10z" />
        <path d="M5645 6965 c-55 -36 -127 -83 -160 -104 -33 -22 -134 -87 -225 -147 -91 -59 -264 -172 -385 -252 -121 -79 -224 -152 -229 -162 -22 -48 -10 -58 471 -385 258 -175 505 -345 550 -377 83 -59 114 -69 149 -44 17 13 19 30 22 205 l4 190 486 3 c487 4 487 4 582 30 145 39 244 81 364 153 218 131 372 286 509 513 52 86 113 220 123 270 10 50 -15 50 -98 -1 -171 -104 -320 -165 -521 -217 -232 -59 -276 -61 -897 -58 l-555 3 -5 213 c-5 229 -6 232 -60 232 -14 0 -70 -29 -125 -65z" />
        <path d="M4575 6019 c-3 -19 -5 -304 -3 -634 l3 -600 24 -52 c13 -29 41 -69 63 -89 79 -71 63 -69 558 -69 431 0 446 1 490 21 60 28 126 98 145 153 12 34 15 94 15 261 l0 216 -127 82 c-71 45 -234 152 -363 238 -596 395 -756 498 -776 502 -19 3 -24 -1 -29 -29z" />
      </g>
    </svg>
  );
}

const fmtSize = (bytes) => {
  if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  return (bytes / 1024).toFixed(0) + ' KB';
};

const outName = (f) =>
  f.type === 'image/png'
    ? f.name.replace(/\.png$/i, '') + '-clean.png'
    : f.name.replace(/\.[^.]+$/, '') + '-clean.jpg';

const stripImage = (file) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      canvas.getContext('2d').drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          if (blob) resolve(blob);
          else reject(new Error('sin blob'));
        },
        file.type === 'image/png' ? 'image/png' : 'image/jpeg',
        0.92
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('error de imagen'));
    };
    img.src = url;
  });

export default function ToolsPage() {
  const [items, setItems] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const inputRef = useRef(null);

  const addFiles = async (fileList) => {
    const arr = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    const newItems = await Promise.all(
      arr.map(async (file) => {
        let metaCount = 0;
        try {
          const meta = await exifr.parse(file);
          metaCount = meta ? Object.keys(meta).length : 0;
        } catch (e) {
          metaCount = 0;
        }
        return {
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          metaCount,
          status: 'pending',
          preview: URL.createObjectURL(file),
          cleanUrl: null,
        };
      })
    );
    setItems((prev) => [...prev, ...newItems]);
  };

  const cleanOne = async (item) => {
    setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, status: 'cleaning' } : it)));
    try {
      const blob = await stripImage(item.file);
      const cleanUrl = URL.createObjectURL(blob);
      setItems((prev) =>
        prev.map((it) => (it.id === item.id ? { ...it, status: 'clean', cleanUrl } : it))
      );
    } catch (e) {
      setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, status: 'error' } : it)));
    }
  };

  const cleanAll = async () => {
    setProcessing(true);
    const pending = items.filter((i) => i.status === 'pending' || i.status === 'error');
    for (const it of pending) {
      await cleanOne(it);
    }
    setProcessing(false);
  };

  const removeItem = (id) => setItems((prev) => prev.filter((it) => it.id !== id));

  const downloadAll = async () => {
    const cleanItems = items.filter((it) => it.status === 'clean' && it.cleanUrl);
    if (cleanItems.length === 0) return;

    // 1) Chrome/Edge desktop → selector de carpeta
    if (window.showDirectoryPicker) {
      try {
        const dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        for (const it of cleanItems) {
          const res = await fetch(it.cleanUrl);
          const blob = await res.blob();
          const fileHandle = await dirHandle.getFileHandle(outName(it.file), { create: true });
          const writable = await fileHandle.createWritable();
          await writable.write(blob);
          await writable.close();
        }
        return;
      } catch (e) {
        if (e.name === 'AbortError') return;
      }
    }

    // 2) iOS / Android → share sheet nativo
    if (navigator.canShare) {
      try {
        const files = [];
        for (const it of cleanItems) {
          const res = await fetch(it.cleanUrl);
          const blob = await res.blob();
          files.push(new File([blob], outName(it.file), { type: blob.type }));
        }
        if (files.length && navigator.canShare({ files })) {
          await navigator.share({ files, title: 'Flipscale — fotos limpias' });
          return;
        }
      } catch (e) {
        if (e.name === 'AbortError') return;
      }
    }

    // 3) Fallback → descargas individuales
    for (const it of cleanItems) {
      const a = document.createElement('a');
      a.href = it.cleanUrl;
      a.download = outName(it.file);
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const totalMeta = items.reduce((s, it) => s + it.metaCount, 0);
  const cleanCount = items.filter((it) => it.status === 'clean').length;
  const pendingCount = items.filter((it) => it.status === 'pending' || it.status === 'error').length;

  return (
    <div className="min-h-screen bg-paper text-brand-900">
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-brand-900/10 bg-paper/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-8">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="flex items-center gap-2.5 text-brand-900 transition hover:opacity-70">
              <Logo />
              <span className="text-[15px] font-bold tracking-tight">FLIPSCALE</span>
            </Link>
            <div className="mx-1 h-8 w-px bg-brand-900/10" />
            <span className="text-sm font-medium text-text-secondary">Borrado de metadatos</span>
          </div>
          <Link
            href="/dashboard"
            className="text-sm font-medium text-text-secondary transition hover:text-brand-900"
          >
            ← Volver al dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-8 py-10">
        {/* TÍTULO */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl tracking-tight text-brand-900 md:text-4xl">Fotos sin rastros</h1>
          <p className="mt-2 max-w-2xl text-text-primary">
            Elimina la información oculta de tus imágenes (GPS, dispositivo, fechas) antes de
            subirlas a Vinted, Wallapop o Etsy. Todo ocurre en tu navegador: tus fotos nunca se
            suben a ningún servidor.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* COLUMNA PRINCIPAL */}
          <div className="lg:col-span-2">
            {/* DROPZONE */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                addFiles(e.dataTransfer.files);
              }}
              onClick={() => inputRef.current?.click()}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-14 text-center transition-all duration-300 ${
                dragging
                  ? 'border-brand-900 bg-brand-900/5'
                  : 'border-brand-900/20 bg-white hover:border-brand-900/40'
              }`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-900/5">
                <svg className="h-7 w-7 text-brand-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                  />
                </svg>
              </div>
              <p className="font-serif text-lg font-bold text-brand-900">Arrastra tus fotos aquí</p>
              <p className="mt-1 text-sm text-brand-900/50">o haz clic para seleccionarlas · JPG, PNG, WEBP</p>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  addFiles(e.target.files);
                  e.target.value = '';
                }}
              />
            </div>

            {/* BARRA DE ACCIÓN */}
            {items.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-brand-900/10 bg-white p-4">
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="text-text-secondary">
                    <span className="font-semibold text-brand-900">{items.length}</span> fotos
                  </span>
                  <span className="text-text-secondary">
                    <span className="font-semibold text-brand-900">{totalMeta}</span> datos detectados
                  </span>
                  <span className="text-text-secondary">
                    <span className="font-semibold text-profit">{cleanCount}</span> limpias
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setItems([])}
                    className="rounded-md px-4 py-2 text-sm font-medium text-text-secondary transition hover:bg-paper hover:text-brand-900"
                  >
                    Vaciar lista
                  </button>
                  {cleanCount > 0 && (
                    <button
                      onClick={downloadAll}
                      className="rounded-md bg-brand-900 px-5 py-2 text-sm font-semibold text-paper transition hover:bg-brand-800"
                    >
                      Descargar todo ({cleanCount})
                    </button>
                  )}
                  <button
                    onClick={cleanAll}
                    disabled={processing || pendingCount === 0}
                    className="rounded-md border border-brand-900/15 bg-white px-5 py-2 text-sm font-semibold text-brand-900 transition hover:bg-paper disabled:opacity-60"
                  >
                    {processing ? 'Limpiando…' : `Limpiar todo (${pendingCount})`}
                  </button>
                </div>
              </div>
            )}

            {/* LISTA DE ARCHIVOS */}
            <div className="mt-4 space-y-3">
              {items.map((it) => (
                <div key={it.id} className="flex items-center gap-4 rounded-lg border border-brand-900/10 bg-white p-3">
                  <img
                    src={it.preview}
                    alt={it.file.name}
                    className="h-14 w-14 shrink-0 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-brand-900">{it.file.name}</p>
                    <p className="mt-0.5 text-xs text-brand-900/50">
                      {fmtSize(it.file.size)} ·{' '}
                      {it.metaCount > 0 ? (
                        <span className="font-medium text-brand-900">{it.metaCount} datos ocultos</span>
                      ) : (
                        <span>sin datos ocultos</span>
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {it.status === 'clean' ? (
                      <>
                        <span className="hidden items-center gap-1 rounded-md bg-profit/10 px-2.5 py-1 text-xs font-semibold text-profit sm:inline-flex">
                          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          Limpia
                        </span>
                        <a
                          href={it.cleanUrl}
                          download={outName(it.file)}
                          className="rounded-md bg-brand-900/5 px-4 py-2 text-xs font-semibold text-brand-900 transition hover:bg-brand-900/10"
                        >
                          Descargar
                        </a>
                      </>
                    ) : it.status === 'cleaning' ? (
                      <span className="text-xs font-medium text-brand-900/50">Limpiando…</span>
                    ) : it.status === 'error' ? (
                      <button
                        onClick={() => cleanOne(it)}
                        className="rounded-md bg-expense/10 px-4 py-2 text-xs font-semibold text-expense transition hover:bg-expense/20"
                      >
                        Reintentar
                      </button>
                    ) : (
                      <button
                        onClick={() => cleanOne(it)}
                        className="rounded-md bg-brand-900/5 px-4 py-2 text-xs font-semibold text-brand-900 transition hover:bg-brand-900/10"
                      >
                        Limpiar
                      </button>
                    )}
                    <button
                      onClick={() => removeItem(it.id)}
                      className="rounded-md p-2 text-brand-900/40 transition hover:bg-paper hover:text-brand-900"
                      aria-label="Quitar"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PANEL INFORMATIVO */}
          <div className="space-y-4">
            <div className="rounded-lg border border-brand-900/10 bg-white p-6">
              <h3 className="font-serif text-lg tracking-tight text-brand-900">Qué se elimina</h3>
              <div className="mt-4 space-y-3">
                {[
                  ['Ubicación GPS', 'Coordenadas de dónde se hizo la foto'],
                  ['Dispositivo', 'Modelo de cámara o móvil y ajustes'],
                  ['Fechas y software', 'Cuándo y con qué se editó la imagen'],
                ].map(([t, d]) => (
                  <div key={t} className="flex gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-expense/10">
                      <svg className="h-3.5 w-3.5 text-expense" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-brand-900">{t}</p>
                      <p className="text-xs text-text-secondary">{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-brand-900/10 bg-white p-6">
              <h3 className="font-serif text-lg tracking-tight text-brand-900">Por qué importa</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                Al publicar fotos con metadatos si ya la has publicado una vez te eliminarán el anuncio. Esta herramienta lo que hace es ahorrarte tiempo haciendo fotos a cada producto.
              </p>
            </div>

            <div className="rounded-lg border border-brand-900/10 bg-white p-6">
              <h3 className="font-serif text-lg tracking-tight text-brand-900">100% privado</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                El procesamiento ocurre en tu navegador con tecnología local. Ninguna imagen
                sale de tu dispositivo.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-brand-900">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Sin subidas a servidores
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}