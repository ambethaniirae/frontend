'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';

export default function GalleryClient({ items = [] }) {
  const albums = useMemo(() => {
    const unique = new Set(items.map((item) => item.album || 'Editorial'));
    return ['All', ...Array.from(unique)];
  }, [items]);

  const [selectedAlbum, setSelectedAlbum] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const titleId = useId();

  const filteredItems = useMemo(() => {
    if (selectedAlbum === 'All') return items;
    return items.filter((item) => (item.album || 'Editorial') === selectedAlbum);
  }, [items, selectedAlbum]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredItems.length]);

  const currentItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  return (
    <div>
      {/* Album Filter Tabs */}
      {albums.length > 2 && (
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {albums.map((album) => {
            const isSelected = selectedAlbum === album;
            return (
              <button
                key={album}
                type="button"
                onClick={() => {
                  setSelectedAlbum(album);
                  setActiveIndex(null);
                }}
                className={`border px-5 py-2 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                  isSelected
                    ? 'border-[#1c1917] bg-[#1c1917] text-[#faf8f5]'
                    : 'border-[#e7e2da] bg-white text-[#57534e] hover:border-[#a68a64] hover:text-[#1c1917]'
                }`}
              >
                {album}
              </button>
            );
          })}
        </div>
      )}

      {/* Responsive Editorial Grid */}
      {filteredItems.length === 0 ? (
        <p className="py-16 text-center text-sm text-[#78716c]">No photographs available in this album.</p>
      ) : (
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <figure
              key={item._id || idx}
              className="group break-inside-avoid overflow-hidden bg-white shadow-xs"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#a68a64]"
              >
                <img
                  src={item.imageUrl}
                  alt={item.alt || item.caption || item.title}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </button>
              {(item.caption || item.title) && (
                <figcaption className="flex items-center justify-between gap-2 px-4 py-3 text-[11px] tracking-wider text-[#57534e]">
                  <span className="truncate">{item.caption || item.title}</span>
                  <span className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-[#a68a64]">
                    {item.album || 'Editorial'}
                  </span>
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onCancel={(e) => {
          e.preventDefault();
          setActiveIndex(null);
        }}
        className="m-auto w-full max-w-4xl border border-[#e7e2da]/30 bg-[#1c1917] p-0 text-[#faf8f5] shadow-2xl"
      >
        {currentItem && (
          <div className="relative flex flex-col">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <h1 id={titleId} className="font-editorial text-lg tracking-wide">
                {currentItem.caption || currentItem.title}
              </h1>
              <button
                type="button"
                autoFocus
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="border border-white/20 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-white/80 hover:border-white hover:text-white"
              >
                Close
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black/50 p-4 sm:p-6">
              <img
                src={currentItem.imageUrl}
                alt={currentItem.alt || currentItem.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            {filteredItems.length > 1 && (
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
                  }
                  className="text-[11px] tracking-[0.2em] uppercase text-white/80 hover:text-[#e6d5bc]"
                >
                  ← Previous
                </button>
                <span className="text-[11px] tracking-widest text-white/60">
                  {activeIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % filteredItems.length)}
                  className="text-[11px] tracking-[0.2em] uppercase text-white/80 hover:text-[#e6d5bc]"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
