'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { menuData, menuNav, menuSections } from '@/data/menuData';

function MenuSection({ id, title, items, onImageClick }) {
  return (
    <div id={id} className="scroll-mt-32">
      <div className="text-center py-4 border-b-2 border-[#c9a227] mb-6">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#145036]">
          {title}
        </h2>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => item.image && onImageClick(item.image, item.name)}
            className={`flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-100 hover:border-[#c9a227] transition-colors ${item.image ? 'cursor-pointer' : ''}`}
          >
            {item.image && (
              <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#2d2d2d]">
                {item.name}
              </h3>
              {item.description && (
                <p className="text-sm text-[#666666] mt-1">
                  {item.description}
                </p>
              )}
            </div>
            <span className="font-[family-name:var(--font-playfair)] text-lg font-bold text-[#c9a227] ml-4 whitespace-nowrap">
              {item.price}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Menu() {
  const navRef = useRef(null);
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (image, name) => {
    setLightbox({ image, name });
  };

  return (
    <>
      {/* Navigation */}
      <div className="sticky top-16 bg-[#145036] z-40">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div
            ref={navRef}
            className="flex gap-2 overflow-x-auto pb-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {menuNav.map((nav) => (
              <a
                key={nav.id}
                href={`#${nav.id}`}
                className="px-3 py-1.5 text-xs border border-[#c9a227] text-white rounded hover:bg-[#c9a227] hover:text-[#145036] transition-colors whitespace-nowrap flex-shrink-0"
              >
                {nav.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 space-y-12">
          {menuSections.map((section) => (
            <MenuSection
              key={section.key}
              id={section.id}
              title={menuData[section.key].title}
              items={menuData[section.key].items}
              onImageClick={openLightbox}
            />
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white text-4xl hover:text-[#c9a227] transition-colors"
            onClick={() => setLightbox(null)}
          >
            &times;
          </button>
          <div
            className="relative max-w-5xl w-full max-h-[85vh] rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.image}
              alt={lightbox.name}
              width={1600}
              height={1200}
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1024px"
            />
          </div>
        </div>
      )}
    </>
  );
}
