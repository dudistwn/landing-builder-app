import React, { useState, useEffect, useRef } from 'react';
import { 
  Monitor, Smartphone, Wand2, Copy, Download, Info, 
  Plus, Trash2, CheckCircle2, Menu, Layout, Palette,
  Sparkles, Code, Loader2, Bot, MessageSquare, Tag, 
  HelpCircle, List, BarChart, Video, Images, Star, 
  MousePointerClick, ToggleLeft, Share2, Upload, AlertCircle,
  ArrowUp, ArrowDown, ShoppingBag, AlignLeft
} from 'lucide-react';

const DEFAULT_CONFIG = {
  sectionOrder: ['hero', 'stats', 'about', 'video', 'products', 'gallery', 'benefits', 'features', 'pricing', 'testimonials', 'faqs', 'cta'],
  sections: {
    header: true, hero: true, stats: true, about: true,
    video: false, products: false, gallery: true, benefits: true, features: true,
    pricing: false, testimonials: true, faqs: true, cta: true,
    footer: true, whatsappFloat: true
  },
  tracking: { metaPixel: '', gtm: '' },
  header: { brandName: 'BrandKu', logoUrl: '', menuItems: [{ label: 'Tentang', link: '#about' }, { label: 'Produk', link: '#products' }, { label: 'FAQ', link: '#faq' }] },
  hero: { variant: 'product_showcase', align: 'center', badge: '10+ Tahun Pengalaman', title: 'Tuntaskan Tujuan Anda Bersama Kami', subtitle: 'Dapatkan pendampingan personal untuk mencapai target Anda dengan berkualitas tinggi, tepat waktu, dan bebas hambatan.', ctaText: 'Konsultasi Gratis', ctaLink: '#checkout-form', mpText: '', mpLink: '', imageUrl: 'https://images.pexels.com/photos/9572624/pexels-photo-9572624.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  stats: { variant: 'gradient_bar', items: [{ value: '500+', label: 'Proyek Selesai' }, { value: '98%', label: 'Tingkat Kepuasan' }] },
  about: { variant: 'split', title: 'Mengenal Kami Lebih Dekat', content: 'Kami adalah tim profesional yang berdedikasi untuk memberikan solusi terbaik. Dengan pendekatan yang terstruktur, kami menjamin kualitas di setiap langkah proses yang Anda lalui.', imageUrl: '' },
  video: { youtubeId: 'dQw4w9WgXcQ' },
  products: { variant: 'grid_1_mobile', items: [{ image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', title: 'Produk Premium A', price: 'Rp 299.000', waLink: '#checkout-form', mpText: '', mpLink: '' }] },
  gallery: { variant: 'grid_2', items: ['https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80'] },
  benefits: { variant: 'cards_grid', items: [{ title: 'Ahli di Bidangnya', desc: 'Ditangani langsung oleh praktisi berpengalaman yang memahami standar industri.' }, { title: 'Privasi Terjamin', desc: 'Keamanan data dan privasi Anda adalah prioritas utama kami.' }] },
  features: { variant: 'checklist', items: [{ title: 'Konsultasi Mendalam', desc: 'Menentukan metode dan strategi yang paling relevan untuk Anda.' }, { title: 'Analisis Akurat', desc: 'Pemrosesan data yang tepat dengan interpretasi hasil yang jelas.' }] },
  testimonials: { variant: 'quote_large', items: [{ name: 'Andi S.', role: 'Pengusaha', content: 'Sangat membantu operasional bisnis saya. Kinerja luar biasa dan sangat profesional.' }] },
  pricing: { variant: 'cards', items: [{ name: 'Pro', price: 'Rp 199k', period: '/bulan', features: ['Layanan Lengkap', 'Prioritas Utama', 'Gratis Revisi'], isPopular: true }] },
  faqs: { variant: 'two_columns', items: [{ q: 'Apakah ada garansi?', a: 'Kami memberikan layanan maksimal agar hasil berkualitas, kepuasan Anda terjamin.' }] },
  checkout: { title: 'Isi Form Pemesanan', promoSubtitle: 'Harga Normal <strike>Rp 500.000</strike>', price: 'Rp 249.000', waNumber: '6281234567890', btnText: 'PESAN & BAYAR DI TEMPAT (COD)' },
  cta: { variant: 'simple_centered', title: 'Siap Memulai Bersama Kami?', subtitle: 'Jangan biarkan kendala menghambat Anda. Konsultasikan sekarang juga.', btnText: 'Hubungi Kami', btnLink: '#checkout-form', mpText: '', mpLink: '' },
  footer: { copyright: '2026 Hak Cipta Dilindungi.', description: 'Partner terbaik untuk pertumbuhan Anda. Terpercaya, transparan, dan berorientasi pada hasil.', address: '', mapsUrl: '', email: '', phone: '', workingHours: '', socials: [] },
  whatsappFloat: { number: '6281234567890', message: 'Halo, saya ingin bertanya lebih lanjut.' },
  visual: { primaryColor: '#059669', fontFamily: 'Plus Jakarta Sans', theme: 'light' }
};

const SECTION_TEMPLATES = {
  hero: DEFAULT_CONFIG.hero,
  stats: DEFAULT_CONFIG.stats,
  about: DEFAULT_CONFIG.about,
  products: DEFAULT_CONFIG.products,
  video: DEFAULT_CONFIG.video,
  gallery: DEFAULT_CONFIG.gallery,
  benefits: DEFAULT_CONFIG.benefits,
  features: DEFAULT_CONFIG.features,
  pricing: DEFAULT_CONFIG.pricing,
  testimonials: DEFAULT_CONFIG.testimonials,
  faqs: DEFAULT_CONFIG.faqs,
  checkout: DEFAULT_CONFIG.checkout,
  cta: DEFAULT_CONFIG.cta,
  text_block: { title: 'Judul Teks', content: 'Tuliskan paragraf atau penjelasan bebas Anda di sini...', align: 'left' },
  custom_html: { htmlCode: '<!-- Paste script form dari OrderOnline / Scalev di sini -->\n<div id="custom-form-container"></div>' },
  spacer: { height: '40px' }
};

const FONT_OPTIONS = ['Plus Jakarta Sans', 'Outfit', 'Inter', 'Poppins'];
const COLOR_OPTIONS = [
  { name: 'Emerald', hex: '#059669' }, { name: 'Blue', hex: '#1e3a8a' }, 
  { name: 'Rose', hex: '#e11d48' }, { name: 'Amber', hex: '#d97706' }, 
  { name: 'Violet', hex: '#6d28d9' }, { name: 'Slate', hex: '#334155' }
];

const getBaseType = (key) => {
  const types = Object.keys(SECTION_TEMPLATES);
  return types.find(t => key === t || key.startsWith(t + '_')) || key;
};

const getIconForType = (type) => {
  const map = { hero: Layout, stats: BarChart, about: Info, products: ShoppingBag, video: Video, gallery: Images, benefits: Star, features: List, pricing: Tag, testimonials: MessageSquare, faqs: HelpCircle, checkout: ShoppingBag, cta: MousePointerClick, text_block: AlignLeft, custom_html: Code, spacer: ArrowDown };
  return map[type] || Layout;
};

const getLabelForType = (key, type) => {
  const names = { hero: 'Hero', stats: 'Stats', about: 'Sales Copy', products: 'Produk', video: 'Video', gallery: 'Galeri', benefits: 'Benefits', features: 'Fitur', pricing: 'Harga', testimonials: 'Testimoni', faqs: 'FAQ', checkout: 'Form Order', cta: 'CTA', text_block: 'Teks Bebas', custom_html: 'Custom HTML', spacer: 'Spasi / Jarak' };
  let label = names[type] || type;
  if (key !== type) label += ' (Copy)';
  return label;
};

const getSocialIcon = (platform) => {
  if (!platform) return '';
  const p = platform.toLowerCase();
  if (p.includes('facebook') || p.includes('fb')) return `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`;
  if (p.includes('twitter') || p.includes('x')) return `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>`;
  if (p.includes('instagram') || p.includes('ig')) return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`;
};

const RichTextArea = ({ value, onChange, placeholder, rows = 3 }) => {
  const textareaRef = useRef(null);
  const insertTag = (openTag, closeTag = '') => {
      const el = textareaRef.current;
      if(!el) return;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const text = el.value || '';
      const newText = text.substring(0, start) + openTag + text.substring(start, end) + closeTag + text.substring(end);
      onChange(newText);
      setTimeout(() => {
          el.focus();
          el.setSelectionRange(start + openTag.length, start + openTag.length + (end - start));
      }, 0);
  };
  return (
      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-all shadow-sm">
          <div className="flex bg-slate-50 border-b border-slate-200 px-2 py-1.5 gap-1.5 overflow-x-auto hide-scrollbar">
              <button type="button" onClick={() => insertTag('<b>', '</b>')} className="px-2 py-1 hover:bg-slate-200 rounded text-xs font-bold" title="Tebal (Bold)">B</button>
              <button type="button" onClick={() => insertTag('<i>', '</i>')} className="px-2 py-1 hover:bg-slate-200 rounded text-xs italic" title="Miring (Italic)">I</button>
              <button type="button" onClick={() => insertTag('<u>', '</u>')} className="px-2 py-1 hover:bg-slate-200 rounded text-xs underline" title="Garis Bawah (Underline)">U</button>
              <div className="w-px h-4 bg-slate-300 self-center mx-1"></div>
              <button type="button" onClick={() => insertTag('<br/>\n')} className="px-2 py-1 hover:bg-slate-200 rounded text-xs font-mono text-slate-500" title="Baris Baru (Enter)">&lt;br&gt;</button>
              <button type="button" onClick={() => insertTag('<ul style="list-style-type: disc; padding-left: 20px; margin: 10px 0;">\n<li>', '</li>\n</ul>')} className="px-2 py-1 hover:bg-slate-200 rounded text-xs text-slate-500" title="Bullet List">List</button>
              <button type="button" onClick={() => insertTag('<mark>', '</mark>')} className="px-2 py-1 hover:bg-slate-200 rounded text-xs bg-yellow-100 text-yellow-800" title="Highlight Kuning">Mark</button>
              <div className="w-px h-4 bg-slate-300 self-center mx-1"></div>
              <button type="button" onClick={() => insertTag('<ul class="lp-list-x">\n<li>', '</li>\n</ul>')} className="px-2 py-1 hover:bg-slate-200 rounded text-xs text-red-600 font-bold" title="List Masalah (Silang X)">❌ List</button>
              <button type="button" onClick={() => insertTag('<ul class="lp-list-check">\n<li>', '</li>\n</ul>')} className="px-2 py-1 hover:bg-slate-200 rounded text-xs text-emerald-600 font-bold" title="List Solusi (Centang Hijau)">✅ List</button>
          </div>
          <textarea ref={textareaRef} value={value || ''} onChange={e => onChange(e.target.value)} rows={rows} className="w-full p-3 text-[13px] text-slate-700 outline-none resize-y" placeholder={placeholder} />
      </div>
  );
};

const generateFullPageWithAI = async (businessIdea) => {
  const apiKey = ""; // KOSONGKAN SAAT PRODUKSI
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
  
  const systemPrompt = `Anda adalah Web Designer & Copywriter. Buatkan landing page. Format JSON:
  {
    "header": { "brandName": "Brand", "menuItems": [{"label": "Tentang", "link": "#about"}] },
    "hero": { "variant": "product_showcase", "align": "center", "badge": "PROMO", "title": "Headline Gunakan <mark>Highlight Kuning</mark> Pada Teks Penting", "subtitle": "Deskripsi hero", "ctaText": "PESAN SEKARANG", "ctaLink": "#checkout-form", "imageUrl": "URL Unsplash" },
    "stats": { "variant": "gradient_bar", "items": [{"value": "100+", "label": "Label"}] },
    "about": { "variant": "sales_copy", "title": "Sering Mengalami Ini?", "content": "Tulis masalah pelanggan dengan emoji ❌ di awal baris", "imageUrl": "URL Unsplash" },
    "benefits": { "variant": "cards_grid", "items": [{"title": "Benefit Utama", "desc": "Penjelasan"}] },
    "testimonials": { "variant": "quote_large", "items": [{"name": "Nama", "role": "Pembeli", "content": "Review"}] },
    "checkout": { "title": "Isi Form Pemesanan", "promoSubtitle": "Harga Normal <strike>Rp 500.000</strike>", "price": "Rp 249.000", "waNumber": "6281234567890", "btnText": "PESAN SEKARANG" },
    "faqs": { "variant": "two_columns", "items": [{"q": "Tanya?", "a": "Jawab."}] },
    "cta": { "variant": "simple_centered", "title": "Siap pesan?", "subtitle": "Ayo buruan", "btnText": "KLAIM PROMO SEKARANG", "btnLink": "#checkout-form" },
    "footer": { "description": "Deskripsi singkat.", "copyright": "2026 Hak Cipta Dilindungi." },
    "visual": { "primaryColor": "#059669", "fontFamily": "Inter", "theme": "light" }
  }`;

  const payload = { contents: [{ parts: [{ text: `Ide produk: ${businessIdea}` }] }], systemInstruction: { parts: [{ text: systemPrompt }] }, generationConfig: { responseMimeType: "application/json" } };
  try {
    const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (result.candidates && result.candidates[0]?.content?.parts?.[0]?.text) return JSON.parse(result.candidates[0].content.parts[0].text);
    return null;
  } catch (error) { return null; }
};

const generateBloggerHTML = (config) => {
  if (!config) return '';
  const { sections, sectionOrder, header, footer, visual, tracking, whatsappFloat } = config;

  const renderBlocks = {
    hero: (key) => {
      const data = config[key]; if (!sections[key]) return '';
      const alignClass = data.align === 'left' ? 'text-left' : data.align === 'right' ? 'text-right' : 'text-center';
      const flexAlign = data.align === 'left' ? 'flex-start' : data.align === 'right' ? 'flex-end' : 'center';

      return `
        <section class="hero-section" id="${key}">
            <div class="container ${alignClass}" style="display: flex; flex-direction: column; align-items: ${flexAlign};">
                ${data.badge ? `<div class="hero-badge" data-builder-path="${key}.badge">${data.badge}</div>` : ''}
                <h1 data-builder-path="${key}.title" class="hero-title">${data.title}</h1>
                
                ${data.imageUrl ? `
                <div class="hero-visual-box my-4 w-full">
                    <img src="${data.imageUrl}" alt="Hero Image" class="w-full object-cover rounded-xl shadow-md">
                </div>` : ''}

                <div class="hero-subtitle mt-2 mb-6 text-gray-800 leading-relaxed text-[16px] text-left w-full" data-builder-path="${key}.subtitle">
                    ${data.subtitle}
                </div>
                
                <div class="hero-buttons w-full">
                    <a href="${data.ctaLink}" class="btn-wa-pulse w-full shadow-md">
                      <span data-builder-path="${key}.ctaText">${data.ctaText}</span>
                    </a>
                    ${data.mpText && data.mpLink ? `
                    <a href="${data.mpLink}" target="_blank" class="btn-secondary w-full mt-3 flex justify-center py-3 border border-gray-300 rounded-md text-gray-700 font-bold hover:bg-gray-50 transition-colors">
                        ${data.mpText}
                    </a>` : ''}
                </div>
            </div>
        </section>`;
    },
    stats: (key) => {
      const data = config[key]; if (!sections[key]) return '';
      const items = data.items || data || [];
      return `
      <section class="stats-section bg-gray-50 border-y border-gray-200 py-6" id="${key}">
          <div class="container">
              <div class="flex flex-wrap justify-center gap-4">
                  ${items.map((s, i) => `
                  <div class="text-center px-4">
                      <div class="text-2xl font-black text-[var(--primary)]" data-builder-path="${key}.items[${i}].value">${s.value}</div>
                      <p class="text-[13px] font-bold text-gray-500 uppercase tracking-wide mt-1" data-builder-path="${key}.items[${i}].label">${s.label}</p>
                  </div>
                  `).join('')}
              </div>
          </div>
      </section>`;
    },
    about: (key) => {
      const data = config[key]; if (!sections[key]) return '';
      const isCentered = data.variant === 'centered';
      return `
      <section class="sales-copy-section py-8 bg-[#fff5f5]" id="${key}">
          <div class="container ${isCentered ? 'text-center' : ''}">
              <h2 data-builder-path="${key}.title" class="text-[22px] font-black mb-4 text-gray-900">${data.title}</h2>
              
              ${data.imageUrl ? `
              <div class="mb-6 ${isCentered ? 'flex justify-center' : ''}">
                  <img src="${data.imageUrl}" alt="Content Image" class="w-full ${isCentered ? 'max-w-xs' : ''} h-auto object-cover rounded-md shadow-sm">
              </div>` : ''}
              
              <div class="sales-copy-content text-gray-800 text-[16px] leading-relaxed text-content ${isCentered ? 'mx-auto' : ''}" data-builder-path="${key}.content">
                  ${data.content}
              </div>
          </div>
      </section>`;
    },
    benefits: (key) => {
      const data = config[key]; if (!sections[key]) return '';
      const items = data.items || data || [];
      const isList = data.variant === 'list';
      const CheckIcon = `<svg viewBox="0 0 24 24" width="22" height="22" fill="#10b981" class="shrink-0 mt-1"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`;
      
      return `
      <section class="benefits-section py-8 bg-gray-50" id="${key}">
          <div class="container">
              <h2 class="text-[20px] font-bold mb-4 text-gray-900 text-center">Apa yang Anda Dapatkan?</h2>
              <div class="${isList ? 'flex flex-col gap-3' : 'grid grid-cols-2 gap-3'}">
                  ${items.map((b, i) => `
                  <div class="flex gap-3 items-start p-4 bg-white border border-gray-100 rounded-lg shadow-sm">
                      ${CheckIcon}
                      <div>
                          <div class="text-[15px] text-gray-800 leading-snug">
                            <strong data-builder-path="${key}.items[${i}].title" class="block mb-1 text-[16px]">${b.title}</strong> 
                            <span data-builder-path="${key}.items[${i}].desc" class="text-[14px] text-gray-600 block mt-1">${b.desc}</span>
                          </div>
                      </div>
                  </div>
                  `).join('')}
              </div>
          </div>
      </section>`;
    },
    features: (key) => {
      const data = config[key]; if (!sections[key]) return '';
      const items = data.items || data || [];
      const isList = data.variant === 'list';
      return `
      <section class="features-section py-6 bg-white" id="${key}">
          <div class="container">
              <div class="${isList ? 'flex flex-col gap-3' : 'grid grid-cols-2 gap-3'}">
                  ${items.map((f, i) => `
                  <div class="bg-gray-50 p-4 rounded-md border border-gray-200 ${isList ? 'flex items-center gap-4 text-left' : 'text-center'} shadow-sm">
                      <div class="inline-flex items-center justify-center w-10 h-10 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full shrink-0 ${isList ? '' : 'mb-2'}">
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                      <div>
                        <h3 class="font-bold text-[14px] text-gray-900 mb-1" data-builder-path="${key}.items[${i}].title">${f.title}</h3>
                        <p class="text-[13px] text-gray-600" data-builder-path="${key}.items[${i}].desc">${f.desc}</p>
                      </div>
                  </div>
                  `).join('')}
              </div>
          </div>
      </section>`;
    },
    products: (key) => {
      const data = config[key]; if (!sections[key]) return '';
      const items = data.items || [];
      return `
      <section class="products-section py-8 bg-white" id="${key}">
          <div class="container">
              <div class="flex flex-col gap-6">
                  ${items.map((p, i) => `
                  <div class="bg-white rounded-xl overflow-hidden shadow-md border border-gray-200">
                      ${p.image ? `<img src="${p.image}" class="w-full h-auto object-cover" loading="lazy">` : ''}
                      <div class="p-5 text-center">
                          <div class="font-bold text-[18px] text-gray-900 mb-1" data-builder-path="${key}.items[${i}].title">${p.title}</div>
                          <div class="text-[24px] font-black text-[var(--primary)] mb-4" data-builder-path="${key}.items[${i}].price">${p.price}</div>
                          <a href="${p.waLink}" class="btn-wa-pulse w-full py-3.5 text-[16px] rounded-lg shadow">PILIH PAKET INI</a>
                          ${p.mpText && p.mpLink ? `<a href="${p.mpLink}" class="text-[14px] font-bold text-gray-500 underline mt-3 block">${p.mpText}</a>` : ''}
                      </div>
                  </div>
                  `).join('')}
              </div>
          </div>
      </section>`;
    },
    gallery: (key) => {
      const data = config[key]; if (!sections[key]) return '';
      const items = data.items || data || [];
      const gridClass = data.variant === 'grid_1' ? 'grid-cols-1' : 'grid-cols-2';
      return `
      <section class="gallery-section py-8 bg-gray-50" id="${key}">
          <div class="container">
              <h2 class="text-[20px] font-bold mb-4 text-gray-900 text-center">Galeri</h2>
              <div class="grid ${gridClass} gap-3">
                  ${items.map(url => `
                  <div class="rounded-lg overflow-hidden shadow-sm border border-gray-200 ${data.variant === 'grid_1' ? '' : 'aspect-square'}">
                      <img src="${url}" class="w-full ${data.variant === 'grid_1' ? 'h-auto' : 'h-full'} object-cover" loading="lazy">
                  </div>`).join('')}
              </div>
          </div>
      </section>`;
    },
    testimonials: (key) => {
      const data = config[key]; if (!sections[key]) return '';
      const items = data.items || data || [];
      const isGrid = data.variant === 'grid';
      const Stars = `<div class="flex gap-1 text-[#f59e0b] mb-2 text-[18px] leading-none">★★★★★</div>`;
      
      return `
      <section class="testimonials-section py-8 bg-white" id="${key}">
          <div class="container">
              <h2 class="text-[20px] font-black mb-6 text-gray-900 text-center">Kata Mereka Yang Sudah Buktikan</h2>
              <div class="${isGrid ? 'grid grid-cols-2 gap-3' : 'flex flex-col gap-4'}">
                  ${items.map((t, i) => `
                  <div class="bg-gray-50 p-5 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
                      <div class="absolute top-0 left-0 w-1.5 h-full bg-[var(--primary)] opacity-90"></div>
                      ${Stars}
                      <p class="text-[15px] text-gray-800 leading-relaxed italic mb-4" data-builder-path="${key}.items[${i}].content">"${t.content}"</p>
                      <div class="flex items-center gap-3">
                          <div class="w-10 h-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center font-bold text-[16px]">${(t.name || 'U').charAt(0)}</div>
                          <div>
                              <div class="font-bold text-gray-900 text-[15px] leading-tight" data-builder-path="${key}.items[${i}].name">${t.name}</div>
                              <div class="text-[13px] text-gray-500" data-builder-path="${key}.items[${i}].role">${t.role}</div>
                          </div>
                      </div>
                  </div>
                  `).join('')}
              </div>
          </div>
      </section>`;
    },
    faqs: (key) => {
      const data = config[key]; if (!sections[key]) return '';
      const items = data.items || data || [];
      return `
      <section class="faq-section py-8 bg-gray-50" id="${key}">
          <div class="container">
              <h2 class="text-[20px] font-black text-center mb-5 text-gray-900">Pertanyaan Umum</h2>
              <div class="flex flex-col gap-3">
                  ${items.map((f, i) => `
                  <div class="faq-item border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
                      <button class="faq-question w-full text-left p-4 font-bold text-gray-800 text-[15px] flex justify-between items-center" onclick="this.parentElement.classList.toggle('active')">
                          <span data-builder-path="${key}.items[${i}].q">${f.q}</span>
                          <span class="faq-icon text-[20px] transition-transform duration-300 leading-none text-[var(--primary)]">+</span>
                      </button>
                      <div class="faq-answer px-4 pb-4 text-[14px] text-gray-600 leading-relaxed hidden border-t border-gray-100 pt-3">
                          <p data-builder-path="${key}.items[${i}].a">${f.a}</p>
                      </div>
                  </div>
                  `).join('')}
              </div>
          </div>
      </section>
      <style>
        .faq-item.active .faq-icon { transform: rotate(45deg); }
        .faq-item.active .faq-answer { display: block; }
      </style>
      `;
    },
    checkout: (key) => {
      const c = config[key] || {}; if (!sections[key]) return '';
      return `
      <section class="checkout-section py-10 bg-[#fff5f5] border-t-4 border-[var(--primary)]" id="checkout-form">
          <div class="container">
              <h2 class="text-[22px] font-black mb-5 text-gray-900 text-center" data-builder-path="${key}.title">${c.title || 'Isi Form Pemesanan'}</h2>
              
              <div class="bg-white p-5 rounded-xl border-2 border-dashed border-[var(--primary)] mb-6 text-center shadow-sm">
                  <div class="text-[14px] font-semibold text-gray-500 mb-2" data-builder-path="${key}.promoSubtitle">${c.promoSubtitle}</div>
                  <div class="text-[32px] font-black text-[var(--primary)] leading-none" data-builder-path="${key}.price">${c.price}</div>
              </div>

              <form onsubmit="event.preventDefault(); submitOrderForm('${c.waNumber}');" class="space-y-4 bg-white p-6 rounded-xl shadow-md border border-gray-200">
                  <div>
                      <label class="block text-[14px] font-bold text-gray-800 mb-1.5">Nama Lengkap</label>
                      <input type="text" id="orderName" required class="w-full border border-gray-300 rounded-lg p-3 text-[15px] focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] focus:outline-none" placeholder="Masukkan nama Anda"/>
                  </div>
                  <div>
                      <label class="block text-[14px] font-bold text-gray-800 mb-1.5">No. WhatsApp</label>
                      <input type="tel" id="orderWa" required class="w-full border border-gray-300 rounded-lg p-3 text-[15px] focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] focus:outline-none" placeholder="Contoh: 08123456789"/>
                  </div>
                  <div>
                      <label class="block text-[14px] font-bold text-gray-800 mb-1.5">Alamat Lengkap</label>
                      <textarea id="orderAddress" required rows="3" class="w-full border border-gray-300 rounded-lg p-3 text-[15px] focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] focus:outline-none resize-none" placeholder="Kecamatan, Kota, Provinsi, Kodepos..."></textarea>
                  </div>
                  
                  <div class="pt-3">
                      <label class="block text-[14px] font-bold text-gray-800 mb-2">Pilih Metode Pembayaran</label>
                      <div class="flex flex-col gap-2 bg-gray-50 p-3.5 rounded-lg border border-gray-200">
                          <label class="flex items-center gap-3 cursor-pointer p-2 bg-white rounded border border-gray-200 hover:border-[var(--primary)] transition-colors">
                              <input type="radio" name="payment" value="COD (Bayar di Tempat)" checked class="w-5 h-5 text-[var(--primary)]"/>
                              <span class="text-[14px] font-bold text-gray-800">✅ Bayar di Tempat (COD)</span>
                          </label>
                          <label class="flex items-center gap-3 cursor-pointer p-2 bg-white rounded border border-gray-200 hover:border-[var(--primary)] transition-colors">
                              <input type="radio" name="payment" value="Transfer Bank" class="w-5 h-5 text-[var(--primary)]"/>
                              <span class="text-[14px] font-bold text-gray-800">💳 Transfer Bank (BCA/Mandiri/BRI)</span>
                          </label>
                      </div>
                  </div>

                  <button type="submit" class="btn-wa-pulse w-full mt-4 py-4 rounded-xl text-[16px] shadow-lg">
                      <span data-builder-path="${key}.btnText">${c.btnText}</span>
                  </button>
                  <div class="flex justify-center mt-4">
                    <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2F4nL9Q11111/s1600/secure-payment.png" onerror="this.style.display='none'" alt="Secure Payment" class="h-6 opacity-70">
                  </div>
              </form>
          </div>
      </section>
      <script>
        function submitOrderForm(targetWa) {
            var name = document.getElementById('orderName').value;
            var wa = document.getElementById('orderWa').value;
            var address = document.getElementById('orderAddress').value;
            var payment = document.querySelector('input[name="payment"]:checked').value;
            
            var text = "Halo admin, saya mau order:\\n\\n" +
                       "Nama: " + name + "\\n" +
                       "No WA: " + wa + "\\n" +
                       "Alamat: " + address + "\\n" +
                       "Pembayaran: " + payment + "\\n\\n" +
                       "Mohon segera diproses.";
                       
            var cleanWa = targetWa.replace(/\\D/g, '');
            if(cleanWa.startsWith('0')) cleanWa = '62' + cleanWa.substring(1);
            
            window.open("https://wa.me/" + cleanWa + "?text=" + encodeURIComponent(text), "_blank");
        }
      </script>
      `;
    },
    cta: (key) => {
      const data = config[key]; if (!sections[key]) return '';
      return `
      <section class="final-cta py-12 bg-gray-900 text-white text-center" id="${key}">
          <div class="container flex flex-col items-center">
              <h2 data-builder-path="${key}.title" class="text-[22px] font-black mb-3">${data?.title}</h2>
              <div data-builder-path="${key}.subtitle" class="text-[15px] text-gray-300 mb-6 leading-relaxed max-w-[90%]">${data?.subtitle}</div>
              <a href="${data?.btnLink}" class="btn-wa-pulse w-full max-w-xs shadow-lg">
                 <span data-builder-path="${key}.btnText">${data?.btnText}</span>
              </a>
          </div>
      </section>`;
    },
    text_block: (key) => {
        const data = config[key]; if(!sections[key]) return '';
        const alignClass = data.align === 'center' ? 'text-center' : data.align === 'right' ? 'text-right' : 'text-left';
        return `
        <section class="py-8 bg-white" id="${key}">
            <div class="container ${alignClass}">
                ${data.title ? `<h2 data-builder-path="${key}.title" class="text-[20px] font-bold mb-4 text-gray-900">${data.title}</h2>` : ''}
                <div data-builder-path="${key}.content" class="text-gray-800 text-[15px] leading-relaxed text-content">
                    ${data.content}
                </div>
            </div>
        </section>
        <style>
          #${key} .text-content ul { list-style-type: disc; padding-left: 20px; margin: 10px 0; }
          #${key} .text-content ol { list-style-type: decimal; padding-left: 20px; margin: 10px 0; }
        </style>`;
    },
    custom_html: (key) => {
        const data = config[key]; if(!sections[key]) return '';
        return `
        <section class="py-8 bg-white" id="${key}">
            <div class="container w-full overflow-hidden" data-builder-path="${key}.htmlCode">
                ${data.htmlCode}
            </div>
        </section>`;
    },
    spacer: (key) => {
        const data = config[key]; if(!sections[key]) return '';
        return `
        <div id="${key}" style="height: ${data.height || '40px'}; width: 100%; clear: both; background: transparent;"></div>`;
    }
  };

  const activeOrder = config.sectionOrder || DEFAULT_CONFIG.sectionOrder;
  const sectionsHTML = activeOrder.map(key => {
      const baseType = getBaseType(key);
      return renderBlocks[baseType] ? renderBlocks[baseType](key) : '';
  }).join('\n');

  const headTracking = `
    ${tracking?.metaPixel ? `
    <!-- Meta Pixel Code -->
    <script>
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '${tracking.metaPixel}');
      fbq('track', 'PageView');
    </script>
    <noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${tracking.metaPixel}&ev=PageView&noscript=1"/></noscript>
    ` : ''}
    ${tracking?.gtm ? `
    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','${tracking.gtm}');</script>
    ` : ''}
  `;

  const bodyTracking = `
    ${tracking?.gtm ? `
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${tracking.gtm}"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    ` : ''}
  `;

  return `
<!-- SCRIPT WAJIB LANDING PAGE BLOGGER -->
<script>document.body.classList.add('is-landing-page');</script>
${headTracking}

<script src="https://cdn.tailwindcss.com"></script>

${bodyTracking}
<div id="landing-page-wrapper" style="background-color: #e2e8f0; min-height: 100vh; display: flex; justify-content: center; padding: 20px 0;">
<div id="landing-page" data-theme="${visual.theme}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
/* CORE METRIC & MOBILE-FIRST CONSTRAINTS (SCALEV/BERDU STYLE) */
#landing-page {
  --primary: ${visual.primaryColor} !important;
  --body-font: '${visual.fontFamily}', system-ui, sans-serif !important;
  width: 100%;
  max-width: 480px !important; /* UKURAN SPESIFIK MOBILE-FIRST KETAT */
  margin: 0 auto !important;
  background-color: #ffffff;
  box-shadow: 0 10px 40px rgba(0,0,0,0.15);
  font-family: var(--body-font);
  color: #1f2937;
  line-height: 1.5;
  position: relative;
  overflow-x: hidden;
}

body.is-landing-page h1:not(#landing-page h1),
body.is-landing-page .post-title,
body.is-landing-page .header-widget {
    display: none !important;
}

#landing-page .container {
    width: 100% !important;
    padding: 0 20px !important;
    margin: 0 auto !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
}

/* TYPOGRAPHY & HIGHLIGHTS */
#landing-page h1, #landing-page h2, #landing-page h3 { font-family: var(--body-font); font-weight: 800; line-height: 1.3; letter-spacing: -0.02em; }
#landing-page .hero-title { font-size: 26px; color: #000; margin-bottom: 15px; }
#landing-page mark { 
    background-color: #fde047; /* Yellow highlighter */
    padding: 0px 4px; 
    border-radius: 2px; 
    font-weight: 900; 
    color: #000; 
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
}

/* CUSTOM LIST STYLES (RED X & GREEN CHECK) AGAR RAPIH SAAT TURUN BARIS */
#landing-page .text-content .lp-list-x, #landing-page .text-content .lp-list-check { list-style: none !important; padding-left: 0 !important; margin: 15px 0 !important; }
#landing-page .text-content .lp-list-x li, #landing-page .text-content .lp-list-check li { display: flex !important; align-items: flex-start !important; gap: 12px !important; margin-bottom: 12px !important; line-height: 1.5 !important; font-size: 15px !important; color: #374151 !important; }
#landing-page .text-content .lp-list-x li::before { content: ''; display: block; width: 20px; height: 20px; flex-shrink: 0; margin-top: 2px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23dc2626' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='18' y1='6' x2='6' y2='18'%3E%3C/line%3E%3Cline x1='6' y1='6' x2='18' y2='18'%3E%3C/line%3E%3C/svg%3E"); background-size: contain; background-repeat: no-repeat; }
#landing-page .text-content .lp-list-check li::before { content: ''; display: block; width: 20px; height: 20px; flex-shrink: 0; margin-top: 2px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2310b981' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'%3E%3C/polyline%3E%3C/svg%3E"); background-size: contain; background-repeat: no-repeat; }

/* ANIMATED PULSE BUTTON (RED/PRIMARY) */
@keyframes pulse-cta {
    0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.7); }
    70% { transform: scale(1.02); box-shadow: 0 0 0 10px rgba(220, 38, 38, 0); }
    100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(220, 38, 38, 0); }
}
#landing-page .btn-wa-pulse { 
    background-color: #dc2626; /* Warna khusus tombol CTA CTA Kemerahan */
    color: white !important; 
    font-weight: 800; 
    display: flex; 
    align-items: center; 
    justify-content: center; 
    padding: 14px; 
    border-radius: 8px; 
    text-decoration: none !important; 
    transition: all 0.3s ease;
    animation: pulse-cta 2s infinite;
    text-align: center;
    border: none;
    cursor: pointer;
    font-size: 16px;
    letter-spacing: 0.5px;
}
#landing-page .btn-wa-pulse:hover { filter: brightness(1.1); animation-play-state: paused; transform: translateY(-1px); }

/* FLOATING WA HIDDEN IF NOT USED */
#landing-page .floating-whatsapp { display: none; }
</style>

${sections.header ? `
<header class="bg-white border-b border-gray-200 py-3 sticky top-0 z-50 shadow-sm">
  <div class="container flex justify-center">
    <a href="#" class="font-black text-[18px] text-[var(--primary)] text-center w-full">
      ${header?.logoUrl ? `<img src="${header.logoUrl}" style="height:32px;width:auto;margin:0 auto;" alt="Logo"/>` : `<span data-builder-path="header.brandName">${header?.brandName || 'BrandKu'}</span>`}
    </a>
  </div>
</header>
` : ''}

${sectionsHTML}

${sections.footer ? `
<footer class="bg-[#f8fafc] text-gray-500 py-8 text-center text-[13px] border-t border-gray-200">
  <div class="container flex flex-col items-center">
    <div class="font-bold text-gray-700 text-[15px] mb-2">${header?.brandName || 'BrandKu'}</div>
    <div data-builder-path="footer.description" class="mb-4 max-w-[280px] mx-auto leading-relaxed">${footer?.description || ''}</div>
    ${footer?.address ? `<p class="mb-1" data-builder-path="footer.address">${footer.address}</p>` : ''}
    <div class="flex gap-4 justify-center my-4">
      ${(footer?.socials || []).map(s => `
        <a href="${s.url}" target="_blank" class="text-gray-400 hover:text-[var(--primary)] transition-colors">${getSocialIcon(s.platform)}</a>
      `).join('')}
    </div>
    <p class="pt-4 w-full border-t border-gray-200">&copy; <span data-builder-path="footer.copyright">${footer?.copyright || 'Hak Cipta Dilindungi.'}</span></p>
  </div>
</footer>
` : ''}

</div>
</div>
<script type="application/json" id="brandku-config-data">${JSON.stringify(config)}</script>
`;
};

export default function App() {
  const [appState, setAppState] = useState('prompt'); 
  const [businessIdea, setBusinessIdea] = useState('');
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [activeTab, setActiveTab] = useState('layout');
  const [previewMode, setPreviewMode] = useState('mobile'); 
  const [showExportModal, setShowExportModal] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [showImportPasteModal, setShowImportPasteModal] = useState(false);
  const [importPasteCode, setImportPasteCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const iframeRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (appState === 'builder' && iframeRef.current) {
      const htmlContent = generateBloggerHTML(config);
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const blobUrl = URL.createObjectURL(blob);
      iframeRef.current.src = blobUrl;
      return () => URL.revokeObjectURL(blobUrl);
    }
  }, [config, appState, previewMode]);

  const handleMagicGenerate = async (e) => {
    e.preventDefault();
    if (!businessIdea.trim()) return;
    setErrorMsg('');
    setAppState('generating');
    const generatedConfig = await generateFullPageWithAI(businessIdea);
    
    if (generatedConfig) {
      setConfig(prev => ({
        ...prev,
        ...generatedConfig,
        visual: { ...prev.visual, ...(generatedConfig.visual || {}) },
        footer: { ...prev.footer, ...(generatedConfig.footer || {}) },
        sectionOrder: prev.sectionOrder || DEFAULT_CONFIG.sectionOrder
      }));
      setAppState('builder');
      setActiveTab('layout');
    } else {
      setErrorMsg("Gagal menghubungi AI atau format data salah. Coba lagi.");
      setAppState('prompt');
    }
  };

  const processImportedHTML = (htmlString) => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlString, 'text/html');
      const configScript = doc.getElementById('brandku-config-data');
      
      if (configScript) {
        let importedConfig = JSON.parse(configScript.textContent);
        
        const editableElements = doc.querySelectorAll('[data-builder-path]');
        editableElements.forEach(el => {
          const path = el.getAttribute('data-builder-path');
          let value = el.innerHTML;
          
          if(path.includes('content') || path.includes('subtitle') || (path.includes('title') && value.includes('<mark>'))) {
              // Biarkan tag utuh untuk rich text
          } else {
              value = value.replace(/<br\s*[\/]?>/gi, '\n');
              value = value.replace(/<\/p>|<\/div>|<\/li>/gi, '\n'); 
              value = value.replace(/<[^>]*>?/gm, ''); 
          }
          
          const keys = path.replace(/\[(\d+)\]/g, '.$1').split('.');
          let current = importedConfig;
          for (let i = 0; i < keys.length - 1; i++) {
            if (!current[keys[i]]) current[keys[i]] = {};
            current = current[keys[i]];
          }
          current[keys[keys.length - 1]] = value.trim();
        });

        if(!importedConfig.footer.socials) importedConfig.footer.socials = [];
        if(!importedConfig.sectionOrder) importedConfig.sectionOrder = DEFAULT_CONFIG.sectionOrder;
        
        setConfig(importedConfig);
        setAppState('builder');
        setActiveTab('layout');
        setShowImportPasteModal(false);
        setImportPasteCode('');
        setErrorMsg('');
      } else {
        setErrorMsg("Kode HTML ini tidak memiliki data konfigurasi dari Builder ini.");
      }
    } catch (error) {
      console.error("Parse error:", error);
      setErrorMsg("Gagal memproses file/kode HTML.");
    }
  };

  const handleImportHTML = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => processImportedHTML(event.target.result);
    reader.readAsText(file);
    e.target.value = ''; 
  };

  const handleImportPaste = () => {
    if (!importPasteCode.trim()) { setErrorMsg("Harap masukkan (paste) kode HTML terlebih dahulu."); return; }
    processImportedHTML(importPasteCode);
  };

  const updateSectionToggle = (key) => setConfig(prev => ({ ...prev, sections: { ...prev.sections, [key]: !prev.sections[key] } }));
  const updateSectionData = (section, field, value) => setConfig(prev => ({ ...prev, [section]: { ...prev[section], [field]: value } }));
  
  const handleArrayUpdate = (type, index, field, value) => {
    setConfig(prev => {
      let targetObj = prev[type];
      let isObjectVariant = !Array.isArray(targetObj);
      let itemsArray = isObjectVariant ? [...targetObj.items] : [...targetObj];

      if(field === null) itemsArray[index] = value;
      else itemsArray[index] = { ...itemsArray[index], [field]: value };
      
      if(isObjectVariant) return { ...prev, [type]: { ...targetObj, items: itemsArray }};
      return { ...prev, [type]: itemsArray };
    });
  };

  const handleFooterSocialUpdate = (index, field, value) => {
    setConfig(prev => {
      const newFooter = { ...prev.footer };
      const newSocials = [...(newFooter.socials || [])];
      newSocials[index] = { ...newSocials[index], [field]: value };
      newFooter.socials = newSocials;
      return { ...prev, footer: newFooter };
    });
  };

  const addArrayItem = (type, template) => setConfig(prev => {
     let targetObj = prev[type];
     let isObjectVariant = !Array.isArray(targetObj) && targetObj !== undefined;
     let itemsArray = isObjectVariant ? [...(targetObj.items || [])] : [...(targetObj || [])];
     itemsArray.push(template);
     if(isObjectVariant) return { ...prev, [type]: { ...targetObj, items: itemsArray }};
     return { ...prev, [type]: itemsArray };
  });

  const removeArrayItem = (type, index) => setConfig(prev => {
     let targetObj = prev[type];
     let isObjectVariant = !Array.isArray(targetObj) && targetObj !== undefined;
     let itemsArray = isObjectVariant ? [...(targetObj.items || [])] : [...(targetObj || [])];
     itemsArray = itemsArray.filter((_, i) => i !== index);
     if(isObjectVariant) return { ...prev, [type]: { ...targetObj, items: itemsArray }};
     return { ...prev, [type]: itemsArray };
  });

  const moveSectionOrder = (index, direction) => {
    const newOrder = [...(config.sectionOrder || DEFAULT_CONFIG.sectionOrder)];
    if (direction === 'up' && index > 0) {
      [newOrder[index], newOrder[index - 1]] = [newOrder[index - 1], newOrder[index]];
    } else if (direction === 'down' && index < newOrder.length - 1) {
      [newOrder[index], newOrder[index + 1]] = [newOrder[index + 1], newOrder[index]];
    }
    setConfig(prev => ({ ...prev, sectionOrder: newOrder }));
  };

  const duplicateSection = (key) => {
    const baseType = getBaseType(key);
    const newKey = `${baseType}_${Date.now()}`;
    setConfig(prev => {
        const newConfig = { ...prev };
        newConfig[newKey] = JSON.parse(JSON.stringify(prev[key]));
        newConfig.sections = { ...prev.sections, [newKey]: true };
        const index = prev.sectionOrder.indexOf(key);
        const newOrder = [...prev.sectionOrder];
        newOrder.splice(index + 1, 0, newKey);
        newConfig.sectionOrder = newOrder;
        return newConfig;
    });
  };

  const addSection = (baseType) => {
    if(!baseType) return;
    const newKey = `${baseType}_${Date.now()}`;
    setConfig(prev => {
        const newConfig = { ...prev };
        newConfig[newKey] = JSON.parse(JSON.stringify(SECTION_TEMPLATES[baseType]));
        newConfig.sections = { ...prev.sections, [newKey]: true };
        newConfig.sectionOrder = [...prev.sectionOrder, newKey];
        return newConfig;
    });
  };

  const deleteSection = (key) => {
    setConfig(prev => {
        const newConfig = { ...prev };
        newConfig.sectionOrder = prev.sectionOrder.filter(k => k !== key);
        newConfig.sections = { ...prev.sections };
        delete newConfig.sections[key];
        return newConfig;
    });
    if(activeTab === key) setActiveTab('layout');
  };

  const handleCopyCode = async () => {
    const html = generateBloggerHTML(config);
    try {
      await navigator.clipboard.writeText(html);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      const textArea = document.createElement("textarea");
      textArea.value = html;
      document.body.appendChild(textArea);
      textArea.select();
      try { document.execCommand('copy'); setCopySuccess(true); setTimeout(() => setCopySuccess(false), 2000);
      } catch (err2) { console.error("Gagal menyalin kode", err2); }
      textArea.remove();
    }
  };

  const handleDownloadCode = () => {
    const html = generateBloggerHTML(config);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'landing-page-scalev.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (appState === 'prompt' || appState === 'generating') {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 relative overflow-hidden text-slate-50">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-[100px] -z-10 mix-blend-screen"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] -z-10 mix-blend-screen"></div>
        <div className="w-full max-w-2xl text-center space-y-8 animate-in fade-in zoom-in duration-500">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl">
              <Sparkles className="w-12 h-12 text-emerald-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">SALES FUNNEL AI</h1>
          <div className="text-lg md:text-xl text-slate-300 max-w-xl mx-auto leading-relaxed space-y-2">
            <p>Bikin Landing Page Meta Ads Konversi Tinggi.</p>
            <p className="text-base text-slate-400">
              Desain satu kolom (mobile-first), form checkout WA langsung,<br/>
              dan tombol animasi ala Scalev/Berdu.
            </p>
          </div>

          {errorMsg && (
            <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-4 rounded-xl flex items-center justify-center gap-2 max-w-lg mx-auto">
              <AlertCircle className="w-5 h-5" /> {errorMsg}
            </div>
          )}

          {appState === 'prompt' ? (
            <div className="mt-8">
              <form onSubmit={handleMagicGenerate} className="space-y-4">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                  <input
                    type="text" autoFocus required value={businessIdea} onChange={(e) => setBusinessIdea(e.target.value)}
                    placeholder="Ketik produk apa yang ingin Anda jual..."
                    className="relative w-full bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 text-white rounded-2xl p-5 pl-6 pr-32 text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xl placeholder:text-slate-500"
                  />
                  <button type="submit" className="absolute right-2 top-2 bottom-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 rounded-xl font-semibold transition-all shadow-lg flex items-center gap-2">
                    Buat <Wand2 className="w-4 h-4" />
                  </button>
                </div>
              </form>
              
              <div className="mt-8 pt-8 border-t border-slate-700/50 flex flex-col items-center">
                <p className="text-sm text-slate-400 mb-4">Ingin melanjutkan editan sebelumnya?</p>
                <input type="file" accept=".html" ref={fileInputRef} onChange={handleImportHTML} className="hidden" />
                <div className="flex flex-wrap justify-center gap-4">
                  <button type="button" onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors border border-slate-600 shadow-lg">
                    <Upload className="w-4 h-4" /> Dari File HTML
                  </button>
                  <button type="button" onClick={() => setShowImportPasteModal(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors border border-slate-600 shadow-lg">
                    <Code className="w-4 h-4" /> Paste Kode HTML
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="pt-12 flex flex-col items-center justify-center space-y-6">
              <Loader2 className="w-12 h-12 text-emerald-400 animate-spin" />
              <div className="space-y-2 text-center">
                <h3 className="text-xl font-bold text-white">Menyusun Sales Funnel...</h3>
                <p className="text-slate-400">Merangkai elemen checkout, copywriting, dan struktur desain mobile-first.</p>
              </div>
            </div>
          )}

          {showImportPasteModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4 text-left">
              <div className="bg-slate-800 rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-700 animate-in zoom-in-95 duration-200">
                <div className="p-6 border-b border-slate-700 flex justify-between items-center">
                  <h3 className="font-extrabold text-xl text-white flex items-center gap-2"><Code className="w-5 h-5 text-emerald-400"/> Paste Kode HTML</h3>
                  <button onClick={() => setShowImportPasteModal(false)} className="text-slate-400 hover:text-white transition-all">&times;</button>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-slate-400">Tempel kode HTML Landing Page Anda di sini untuk diedit ulang.</p>
                  <textarea
                    value={importPasteCode}
                    onChange={(e) => setImportPasteCode(e.target.value)}
                    className="w-full h-64 bg-slate-900 text-slate-300 p-4 rounded-xl border border-slate-700 font-mono text-[13px] outline-none focus:border-emerald-500 resize-none"
                  ></textarea>
                  <div className="flex justify-end gap-3">
                    <button onClick={() => setShowImportPasteModal(false)} className="px-5 py-2.5 rounded-xl text-slate-300 hover:bg-slate-700 font-medium transition-colors">Batal</button>
                    <button onClick={handleImportPaste} className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl font-bold transition-colors shadow-lg">Lanjutkan Edit</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const currentSectionOrder = config.sectionOrder || DEFAULT_CONFIG.sectionOrder;
  
  const layoutTab = { id: 'layout', icon: ToggleLeft, label: 'Layout & Urutan' };
  const visualTab = { id: 'visual', icon: Palette, label: 'Visual & Tema' };
  const trackingTab = { id: 'tracking', icon: Code, label: 'Tracking/Pixel' };
  const headerTab = { id: 'header', icon: Menu, label: 'Header', check: 'header' };
  const footerTab = { id: 'footer', icon: Share2, label: 'Footer & WA', check: 'footer' };

  const dynamicTabs = currentSectionOrder
      .filter(key => config.sections[key])
      .map(key => {
          const baseType = getBaseType(key);
          return { id: key, icon: getIconForType(baseType), label: getLabelForType(key, baseType), baseType };
      });

  const visibleTabs = [layoutTab, visualTab, trackingTab, headerTab, ...dynamicTabs, footerTab].filter(t => !t.check || config.sections[t.check]);
  
  const activeBaseType = getBaseType(activeTab);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden animate-in fade-in duration-500">
      
      <div className="w-full lg:w-[450px] flex flex-col h-full bg-white/80 backdrop-blur-xl border-r border-slate-200 shadow-2xl z-20">
        
        <div className="px-6 py-4 border-b border-slate-200/60 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <button onClick={() => { setAppState('prompt'); setBusinessIdea(''); }} className="p-2 -ml-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Buat Baru">
              <Bot className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-bold text-[17px] tracking-tight leading-tight text-slate-800">Sales Funnel Builder</h1>
              <p className="text-[11px] text-slate-500 font-medium">Auto-saved</p>
            </div>
          </div>
          <button onClick={() => setShowExportModal(true)} className="text-sm bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-[0_8px_16px_-6px_rgba(220,38,38,0.5)] flex items-center gap-2">
            <Code className="w-4 h-4"/> Export HTML
          </button>
        </div>
        
        <div className="px-4 py-3 bg-slate-50/50 border-b border-slate-200/60 overflow-hidden">
          <div className="flex bg-slate-200/60 p-1.5 rounded-xl overflow-x-auto hide-scrollbar snap-x scroll-smooth">
            {visibleTabs.map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)} 
                className={`flex-none px-4 py-2 text-[13px] font-bold rounded-lg flex justify-center items-center gap-1.5 transition-all snap-start ${
                  activeTab === tab.id ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
                }`}
              >
                <tab.icon className="w-4 h-4"/> {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-200 bg-white">
          
          {activeTab === 'layout' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">Aktifkan Global Config</h3>
                {['header', 'footer', 'whatsappFloat'].map(key => (
                  <div key={key} className="flex items-center justify-between bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-[13px] font-bold text-slate-700 capitalize">{key === 'whatsappFloat' ? 'WhatsApp Floating Button' : key}</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked={config.sections[key]} onChange={() => updateSectionToggle(key)} />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                    </label>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-end border-b border-slate-100 pb-2 mb-4">
                    <h3 className="text-sm font-bold text-slate-800">Urutan & Manajemen Section</h3>
                </div>
                {currentSectionOrder.map((key, index) => {
                    const baseType = getBaseType(key);
                    return (
                  <div key={key} className={`flex flex-col p-3.5 rounded-xl border shadow-sm transition-all ${config.sections[key] ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex flex-col gap-0.5">
                                <button onClick={() => moveSectionOrder(index, 'up')} disabled={index === 0} className="text-slate-400 hover:text-red-600 disabled:opacity-30 disabled:hover:text-slate-400"><ArrowUp className="w-3.5 h-3.5"/></button>
                                <button onClick={() => moveSectionOrder(index, 'down')} disabled={index === currentSectionOrder.length - 1} className="text-slate-400 hover:text-red-600 disabled:opacity-30 disabled:hover:text-slate-400"><ArrowDown className="w-3.5 h-3.5"/></button>
                            </div>
                            <span className="text-[13px] font-bold text-slate-700">{getLabelForType(key, baseType)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button onClick={() => duplicateSection(key)} className="p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 rounded-md transition-colors" title="Duplikasi / Copy Section"><Copy className="w-4 h-4"/></button>
                            <button onClick={() => deleteSection(key)} className="p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors" title="Hapus Section"><Trash2 className="w-4 h-4"/></button>
                            <div className="w-px h-5 bg-slate-200 mx-1"></div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" checked={config.sections[key]} onChange={() => updateSectionToggle(key)} />
                                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-600"></div>
                            </label>
                        </div>
                    </div>
                  </div>
                )})}
                
                <div className="pt-4 flex flex-col items-center justify-between bg-emerald-50/50 p-4 rounded-xl border border-emerald-200 border-dashed gap-3 mt-4">
                    <span className="text-[13px] font-bold text-emerald-800 block w-full text-center">Tambah Blok Baru (Insert)</span>
                    <select onChange={(e) => { addSection(e.target.value); e.target.value = ''; }} className="w-full bg-white border border-emerald-300 text-sm font-bold text-emerald-800 rounded-lg p-2.5 outline-none focus:border-emerald-500 shadow-sm cursor-pointer hover:bg-emerald-50 transition-colors text-center appearance-none">
                        <option value="">+ Pilih Tipe Section...</option>
                        <option value="hero">Hero / Headline</option>
                        <option value="stats">Statistik Angka</option>
                        <option value="about">Sales Copy</option>
                        <option value="products">Katalog Produk</option>
                        <option value="video">Video YouTube</option>
                        <option value="gallery">Galeri Gambar</option>
                        <option value="benefits">Daftar Keuntungan</option>
                        <option value="features">Daftar Fitur</option>
                        <option value="pricing">Tabel Harga</option>
                        <option value="testimonials">Testimoni Pelanggan</option>
                        <option value="faqs">Tanya Jawab (FAQ)</option>
                        <option value="checkout">Form Order Checkout</option>
                        <option value="cta">CTA / Tombol Akhir</option>
                        <option disabled>────────────</option>
                        <option value="text_block">Teks Bebas (Rich Text)</option>
                        <option value="custom_html">Custom HTML / Script API</option>
                        <option value="spacer">Spasi / Jarak Kosong</option>
                    </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'visual' && (
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-500 uppercase block">Warna Tema (Primary)</label>
                <div className="flex flex-wrap gap-4">
                  {COLOR_OPTIONS.map(c => (
                    <button key={c.name} onClick={() => updateSectionData('visual', 'primaryColor', c.hex)} className={`w-12 h-12 rounded-full transition-all flex items-center justify-center ${config.visual.primaryColor === c.hex ? 'scale-110 ring-4 ring-offset-2 ring-slate-300 shadow-md' : 'hover:scale-110'}`} style={{ backgroundColor: c.hex }}>
                      {config.visual.primaryColor === c.hex && <CheckCircle2 className="w-6 h-6 text-white/90" />}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-500 uppercase block">Pilihan Font</label>
                <select value={config.visual.fontFamily} onChange={(e) => updateSectionData('visual', 'fontFamily', e.target.value)} className="w-full border border-slate-300 rounded-xl p-3.5 text-sm bg-white font-bold text-slate-700 outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all">
                  {FONT_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
            </div>
          )}
          
          {activeTab === 'tracking' && (
            <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-blue-800 text-sm font-medium leading-relaxed">
                    Masukkan Pixel ID Anda untuk merekam data pelacakan dari audiens (Iklan Meta/Google).
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Meta / Facebook Pixel ID</label>
                    <input type="text" value={config.tracking?.metaPixel || ''} onChange={(e) => updateSectionData('tracking', 'metaPixel', e.target.value)} placeholder="Contoh: 123456789012345" className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm font-bold outline-none focus:border-red-500" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Google Tag Manager ID</label>
                    <input type="text" value={config.tracking?.gtm || ''} onChange={(e) => updateSectionData('tracking', 'gtm', e.target.value)} placeholder="Contoh: GTM-XXXXXXX" className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm font-bold outline-none focus:border-red-500" />
                </div>
            </div>
          )}

          {activeTab === 'header' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Nama Brand / Logo Teks</label>
                <input type="text" value={config.header.brandName} onChange={(e) => updateSectionData('header', 'brandName', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm font-bold outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Logo Gambar (URL Opsional)</label>
                <input type="text" value={config.header.logoUrl} placeholder="https://..." onChange={(e) => updateSectionData('header', 'logoUrl', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/>
              </div>
            </div>
          )}

          {activeBaseType === 'hero' && (
            <div className="space-y-4">
              <div className="space-y-2 mb-6 p-4 bg-red-50 border border-red-100 rounded-xl">
                  <label className="text-[11px] font-extrabold text-red-800 uppercase block mb-3 tracking-wider">Perataan Teks Hero</label>
                  <div className="flex bg-white rounded-lg p-1 shadow-sm border border-red-100">
                      <button onClick={() => updateSectionData(activeTab, 'align', 'left')} className={`flex-1 py-2 flex justify-center rounded ${config[activeTab].align === 'left' ? 'bg-red-100 text-red-700' : 'text-gray-400 hover:text-gray-700'}`}><AlignLeft className="w-5 h-5"/></button>
                      <button onClick={() => updateSectionData(activeTab, 'align', 'center')} className={`flex-1 py-2 flex justify-center rounded ${config[activeTab].align === 'center' ? 'bg-red-100 text-red-700' : 'text-gray-400 hover:text-gray-700'}`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="21" y1="6" x2="3" y2="6"/><line x1="17" y1="12" x2="7" y2="12"/><line x1="21" y1="18" x2="3" y2="18"/></svg></button>
                      <button onClick={() => updateSectionData(activeTab, 'align', 'right')} className={`flex-1 py-2 flex justify-center rounded ${config[activeTab].align === 'right' ? 'bg-red-100 text-red-700' : 'text-gray-400 hover:text-gray-700'}`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="12" x2="7" y2="12"/><line x1="21" y1="18" x2="3" y2="18"/></svg></button>
                  </div>
              </div>
              <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase">Teks Label / Badge Atas</label><input type="text" value={config[activeTab].badge} onChange={(e) => updateSectionData(activeTab, 'badge', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm font-semibold outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/></div>
              <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase flex justify-between">Judul Utama (H1)</label>
                  <RichTextArea value={config[activeTab].title} onChange={(val) => updateSectionData(activeTab, 'title', val)} rows={3} />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase flex items-center justify-between">Gambar Produk Hero</label>
                <input type="text" value={config[activeTab].imageUrl} placeholder="https://..." onChange={(e) => updateSectionData(activeTab, 'imageUrl', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 text-[13px] outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/>
              </div>

              <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase">Deskripsi Paragraf</label><RichTextArea value={config[activeTab].subtitle} onChange={(val) => updateSectionData(activeTab, 'subtitle', val)} rows={3}/></div>
              
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                  <h4 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">Tombol Pemesanan</h4>
                  <div className="space-y-2"><label className="text-[11px] font-bold text-slate-500">Teks Utama Tombol</label><input type="text" value={config[activeTab].ctaText} onChange={(e) => updateSectionData(activeTab, 'ctaText', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm font-semibold outline-none focus:border-red-500"/></div>
                  <div className="space-y-2"><label className="text-[11px] font-bold text-slate-500">Teks Tombol Secondary (Opsional)</label><input type="text" value={config[activeTab].mpText || ''} placeholder="Beli via Shopee" onChange={(e) => updateSectionData(activeTab, 'mpText', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm font-semibold outline-none focus:border-red-500"/></div>
                  <div className="space-y-2"><label className="text-[11px] font-bold text-slate-500">Link Tombol Secondary</label><input type="text" value={config[activeTab].mpLink || ''} placeholder="https://shopee..." onChange={(e) => updateSectionData(activeTab, 'mpLink', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:border-red-500 text-red-600"/></div>
              </div>
            </div>
          )}

          {activeBaseType === 'stats' && (
             <div className="space-y-4">
               <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-500 uppercase">Metrik/Angka Kepercayaan</label><button onClick={() => addArrayItem(activeTab, { value: '0', label: 'Baru' })} className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded-lg font-bold flex items-center hover:bg-red-100 transition-colors"><Plus className="w-3 h-3 mr-1"/> Tambah</button></div>
               {(config[activeTab].items || config[activeTab] || []).map((s, i) => (
                 <div key={i} className="flex gap-2 relative bg-white p-2 border border-slate-200 rounded-xl group focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500 transition-all shadow-sm">
                    <button onClick={() => removeArrayItem(activeTab, i)} className="absolute -top-2 -right-2 bg-slate-100 text-slate-600 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"><Trash2 className="w-3.5 h-3.5"/></button>
                    <input type="text" value={s.value} placeholder="Nilai" onChange={(e) => handleArrayUpdate(activeTab, i, 'value', e.target.value)} className="w-1/3 text-[15px] font-bold text-slate-800 outline-none border-r border-slate-100 px-2 bg-transparent"/>
                    <input type="text" value={s.label} placeholder="Label" onChange={(e) => handleArrayUpdate(activeTab, i, 'label', e.target.value)} className="w-2/3 text-[13px] font-medium text-slate-600 outline-none px-2 bg-transparent"/>
                 </div>
               ))}
             </div>
          )}
          
          {activeBaseType === 'about' && (
            <div className="space-y-4">
              <div className="space-y-2 mb-6 p-4 bg-red-50 border border-red-100 rounded-xl">
                  <label className="text-[11px] font-extrabold text-red-800 uppercase block mb-3 tracking-wider">Varian Desain Sales Copy</label>
                  <select value={config[activeTab].variant || 'sales_copy'} onChange={(e) => updateSectionData(activeTab, 'variant', e.target.value)} className="w-full border border-red-200 rounded-lg p-2.5 text-sm bg-white font-bold text-red-900 outline-none focus:border-red-500 transition-all">
                      <option value="sales_copy">Standard (Rata Kiri)</option>
                      <option value="centered">Tengah (Centered Text)</option>
                  </select>
              </div>
              <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase">Judul Sales Copy</label><input type="text" value={config[activeTab].title} onChange={(e) => updateSectionData(activeTab, 'title', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm font-bold outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/></div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase flex items-center justify-between">Gambar Ilustrasi Masalah <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-400">Opsional</span></label>
                <input type="text" value={config[activeTab].imageUrl} placeholder="https://..." onChange={(e) => updateSectionData(activeTab, 'imageUrl', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 text-[13px] outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/>
              </div>
              <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase">Konten Copywriting</label><RichTextArea value={config[activeTab].content} onChange={(val) => updateSectionData(activeTab, 'content', val)} rows={8} /></div>
            </div>
          )}

          {activeBaseType === 'benefits' && (
             <div className="space-y-4">
               <div className="space-y-2 mb-6 p-4 bg-red-50 border border-red-100 rounded-xl">
                  <label className="text-[11px] font-extrabold text-red-800 uppercase block mb-3 tracking-wider">Varian Desain Benefit (Mobile)</label>
                  <select value={config[activeTab].variant || 'cards_grid'} onChange={(e) => updateSectionData(activeTab, 'variant', e.target.value)} className="w-full border border-red-200 rounded-lg p-2.5 text-sm bg-white font-bold text-red-900 outline-none focus:border-red-500 transition-all">
                      <option value="cards_grid">Grid (Berdampingan 2 Kolom)</option>
                      <option value="list">Vertical List (Susun Bawah 1 Kolom)</option>
                  </select>
               </div>
               <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-500 uppercase">Benefit Produk</label><button onClick={() => addArrayItem(activeTab, { title: 'Benefit', desc: 'Deskripsi' })} className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded-lg font-bold flex items-center hover:bg-red-100"><Plus className="w-3 h-3 mr-1"/> Tambah</button></div>
               {(config[activeTab].items || config[activeTab] || []).map((b, i) => (
                 <div key={i} className="bg-white border border-slate-200 p-4 rounded-xl relative group focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500 transition-all shadow-sm">
                    <button onClick={() => removeArrayItem(activeTab, i)} className="absolute -top-2.5 -right-2.5 bg-slate-100 text-slate-600 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"><Trash2 className="w-3.5 h-3.5"/></button>
                    <input type="text" value={b.title} onChange={(e) => handleArrayUpdate(activeTab, i, 'title', e.target.value)} className="w-full font-bold text-[14px] text-slate-800 mb-2 outline-none bg-transparent placeholder:text-slate-300"/>
                    <RichTextArea value={b.desc} onChange={(val) => handleArrayUpdate(activeTab, i, 'desc', val)} rows={3}/>
                 </div>
               ))}
             </div>
          )}

          {activeBaseType === 'features' && (
            <div className="space-y-4">
              <div className="space-y-2 mb-6 p-4 bg-red-50 border border-red-100 rounded-xl">
                  <label className="text-[11px] font-extrabold text-red-800 uppercase block mb-3 tracking-wider">Varian Desain Fitur</label>
                  <select value={config[activeTab].variant || 'checklist'} onChange={(e) => updateSectionData(activeTab, 'variant', e.target.value)} className="w-full border border-red-200 rounded-lg p-2.5 text-sm bg-white font-bold text-red-900 outline-none focus:border-red-500 transition-all">
                      <option value="checklist">Grid Kotak (Berdampingan)</option>
                      <option value="list">Vertical List (Memanjang ke bawah)</option>
                  </select>
              </div>
              <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-500 uppercase">Fitur Lengkap</label><button onClick={() => addArrayItem(activeTab, { title: 'Fitur', desc: 'Deskripsi' })} className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded-lg font-bold flex items-center hover:bg-red-100"><Plus className="w-3 h-3 mr-1"/> Tambah</button></div>
              {(config[activeTab].items || config[activeTab] || []).map((f, i) => (
                <div key={i} className="bg-white border border-slate-200 p-4 rounded-xl relative group focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500 transition-all shadow-sm">
                  <button onClick={() => removeArrayItem(activeTab, i)} className="absolute -top-2.5 -right-2.5 bg-slate-100 text-slate-600 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"><Trash2 className="w-3.5 h-3.5"/></button>
                  <input type="text" value={f.title} onChange={(e) => handleArrayUpdate(activeTab, i, 'title', e.target.value)} className="w-full font-bold text-[14px] text-slate-800 mb-2 outline-none bg-transparent"/>
                  <RichTextArea value={f.desc} onChange={(val) => handleArrayUpdate(activeTab, i, 'desc', val)} rows={3}/>
                </div>
              ))}
            </div>
          )}

          {activeBaseType === 'products' && (
            <div className="space-y-4">
               <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-500 uppercase">Katalog Pilihan Paket</label><button onClick={() => addArrayItem(activeTab, { image: '', title: 'Paket Baru', price: 'Rp0', waLink: '#checkout-form', mpText: '', mpLink: '' })} className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded-lg font-bold flex items-center hover:bg-red-100 transition-colors"><Plus className="w-3 h-3 mr-1"/> Tambah</button></div>
               {(config[activeTab]?.items || []).map((p, i) => (
                 <div key={i} className="bg-white border border-slate-200 p-4 rounded-xl relative group focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500 transition-all shadow-sm space-y-3">
                    <button onClick={() => removeArrayItem(activeTab, i)} className="absolute -top-2.5 -right-2.5 bg-slate-100 text-slate-600 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm z-10"><Trash2 className="w-3.5 h-3.5"/></button>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400">Gambar URL (Opsional)</label>
                        <input type="text" value={p.image} placeholder="https://..." onChange={(e) => handleArrayUpdate(activeTab, i, 'image', e.target.value)} className="w-full text-[13px] bg-slate-50 border border-slate-200 p-2 rounded-lg outline-none focus:border-red-500"/>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1"><label className="text-[10px] font-bold text-slate-400">Nama Paket</label><input type="text" value={p.title} onChange={(e) => handleArrayUpdate(activeTab, i, 'title', e.target.value)} className="w-full text-[13px] font-bold text-slate-800 outline-none border-b border-slate-200 pb-1 focus:border-red-500"/></div>
                        <div className="space-y-1"><label className="text-[10px] font-bold text-slate-400">Harga Jual</label><input type="text" value={p.price} onChange={(e) => handleArrayUpdate(activeTab, i, 'price', e.target.value)} className="w-full text-[13px] font-bold text-emerald-600 outline-none border-b border-slate-200 pb-1 focus:border-red-500"/></div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400">Link Order (Gunakan #checkout-form)</label>
                        <input type="text" value={p.waLink} placeholder="#checkout-form" onChange={(e) => handleArrayUpdate(activeTab, i, 'waLink', e.target.value)} className="w-full text-[13px] bg-slate-50 border border-slate-200 p-2 rounded-lg outline-none focus:border-red-500"/>
                    </div>
                 </div>
               ))}
            </div>
          )}

          {activeBaseType === 'video' && (
            <div className="space-y-4">
              <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase">YouTube ID (Bukan Full URL)</label><input type="text" value={config[activeTab].youtubeId} onChange={(e) => updateSectionData(activeTab, 'youtubeId', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 font-mono text-sm font-bold text-slate-700 outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/></div>
            </div>
          )}

          {activeBaseType === 'gallery' && (
            <div className="space-y-4">
               <div className="space-y-2 mb-6 p-4 bg-red-50 border border-red-100 rounded-xl">
                  <label className="text-[11px] font-extrabold text-red-800 uppercase block mb-3 tracking-wider">Tampilan Galeri (Mobile)</label>
                  <select value={config[activeTab].variant || 'grid_2'} onChange={(e) => updateSectionData(activeTab, 'variant', e.target.value)} className="w-full border border-red-200 rounded-lg p-2.5 text-sm bg-white font-bold text-red-900 outline-none focus:border-red-500 transition-all">
                      <option value="grid_2">2 Kolom Gambar (Berjejer)</option>
                      <option value="grid_1">1 Kolom Gambar (Satu per satu)</option>
                  </select>
               </div>
               <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-500 uppercase">Daftar Gambar</label><button onClick={() => addArrayItem(activeTab, '')} className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded-lg font-bold flex items-center hover:bg-red-100 transition-colors"><Plus className="w-3 h-3 mr-1"/> Tambah</button></div>
               {(config[activeTab].items || config[activeTab] || []).map((url, i) => (
                 <div key={i} className="relative group flex gap-2 items-center">
                    <button onClick={() => removeArrayItem(activeTab, i)} className="bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 p-3 rounded-xl shrink-0 transition-colors"><Trash2 className="w-4 h-4"/></button>
                    <input type="text" value={url} placeholder="URL Gambar..." onChange={(e) => handleArrayUpdate(activeTab, i, null, e.target.value)} className="w-full text-[13px] bg-white border border-slate-200 p-3 rounded-xl outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all shadow-sm"/>
                 </div>
               ))}
            </div>
          )}

          {activeBaseType === 'testimonials' && (
            <div className="space-y-4">
               <div className="space-y-2 mb-6 p-4 bg-red-50 border border-red-100 rounded-xl">
                  <label className="text-[11px] font-extrabold text-red-800 uppercase block mb-3 tracking-wider">Varian Desain Testimoni</label>
                  <select value={config[activeTab].variant || 'quote_large'} onChange={(e) => updateSectionData(activeTab, 'variant', e.target.value)} className="w-full border border-red-200 rounded-lg p-2.5 text-sm bg-white font-bold text-red-900 outline-none focus:border-red-500 transition-all">
                      <option value="quote_large">Standard (Susun ke Bawah)</option>
                      <option value="grid">Grid Cards (Berjejer 2 Kolom)</option>
                  </select>
               </div>
               <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-500 uppercase">Testimoni</label><button onClick={() => addArrayItem(activeTab, { name: 'Nama', role: 'Role', content: 'Ulasan' })} className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded-lg font-bold flex items-center hover:bg-red-100"><Plus className="w-3 h-3 mr-1"/> Tambah</button></div>
               {(config[activeTab].items || config[activeTab] || []).map((t, i) => (
                 <div key={i} className="bg-white border border-slate-200 p-4 rounded-xl relative group focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500 transition-all shadow-sm">
                   <button onClick={() => removeArrayItem(activeTab, i)} className="absolute -top-2.5 -right-2.5 bg-slate-100 text-slate-600 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"><Trash2 className="w-3.5 h-3.5"/></button>
                   <div className="grid grid-cols-2 gap-3 mb-2"><input type="text" value={t.name} placeholder="Nama" onChange={(e) => handleArrayUpdate(activeTab, i, 'name', e.target.value)} className="w-full font-bold text-sm text-slate-800 outline-none border-b border-slate-200 pb-1.5 focus:border-red-500 bg-transparent"/><input type="text" value={t.role} placeholder="Status/Umur" onChange={(e) => handleArrayUpdate(activeTab, i, 'role', e.target.value)} className="w-full text-sm font-medium text-slate-500 outline-none border-b border-slate-200 pb-1.5 focus:border-red-500 bg-transparent"/></div>
                   <RichTextArea value={t.content} placeholder="Ulasan positif..." onChange={(val) => handleArrayUpdate(activeTab, i, 'content', val)} rows={3} />
                 </div>
               ))}
            </div>
          )}

          {activeBaseType === 'faqs' && (
             <div className="space-y-4">
               <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-500 uppercase">Tanya Jawab</label><button onClick={() => addArrayItem(activeTab, { q: 'Pertanyaan', a: 'Jawaban' })} className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded-lg font-bold flex items-center hover:bg-red-100"><Plus className="w-3 h-3 mr-1"/> Tambah</button></div>
               {(config[activeTab].items || config[activeTab] || []).map((faq, i) => (
                 <div key={i} className="bg-white border border-slate-200 p-4 rounded-xl relative group focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500 transition-all shadow-sm">
                   <button onClick={() => removeArrayItem(activeTab, i)} className="absolute -top-2.5 -right-2.5 bg-slate-100 text-slate-600 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"><Trash2 className="w-3.5 h-3.5"/></button>
                   <input type="text" value={faq.q} placeholder="Tulis pertanyaan..." onChange={(e) => handleArrayUpdate(activeTab, i, 'q', e.target.value)} className="w-full font-bold text-[14px] text-slate-800 mb-2 outline-none bg-transparent"/>
                   <RichTextArea value={faq.a} placeholder="Tulis jawaban..." onChange={(val) => handleArrayUpdate(activeTab, i, 'a', val)} rows={3}/>
                 </div>
               ))}
             </div>
          )}

          {activeBaseType === 'checkout' && (
            <div className="space-y-4">
              <div className="space-y-2 mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <h4 className="text-[11px] font-extrabold text-emerald-800 uppercase block mb-1 tracking-wider">Pengaturan Checkout Form (WA)</h4>
                  <p className="text-[11px] text-emerald-700 mb-3">Formulir pemesanan ini diletakkan di bagian paling bawah untuk menampung leads langsung ke WhatsApp.</p>
                  
                  <div className="space-y-4 bg-white p-3 rounded-lg border border-emerald-100">
                      <div className="space-y-2"><label className="text-xs font-bold text-slate-500">Judul Form</label><input type="text" value={config[activeTab].title} onChange={(e) => updateSectionData(activeTab, 'title', e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm font-bold outline-none focus:border-emerald-500"/></div>
                      <div className="space-y-2"><label className="text-xs font-bold text-slate-500">Subjudul Harga Coret</label><input type="text" value={config[activeTab].promoSubtitle} onChange={(e) => updateSectionData(activeTab, 'promoSubtitle', e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:border-emerald-500"/></div>
                      <div className="space-y-2"><label className="text-xs font-bold text-slate-500">Harga Promo (Besar)</label><input type="text" value={config[activeTab].price} onChange={(e) => updateSectionData(activeTab, 'price', e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm font-extrabold text-emerald-600 outline-none focus:border-emerald-500"/></div>
                      
                      <div className="pt-2 border-t border-slate-100"></div>
                      <div className="space-y-2"><label className="text-xs font-bold text-slate-500">Nomor WhatsApp Penerima Order (Wajib isi 62...)</label><input type="text" value={config[activeTab].waNumber} onChange={(e) => updateSectionData(activeTab, 'waNumber', e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm font-bold bg-slate-50 outline-none focus:border-emerald-500"/></div>
                      <div className="space-y-2"><label className="text-xs font-bold text-slate-500">Teks Tombol Submit Order</label><input type="text" value={config[activeTab].btnText} onChange={(e) => updateSectionData(activeTab, 'btnText', e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm font-bold outline-none focus:border-emerald-500"/></div>
                  </div>
              </div>
            </div>
          )}

          {activeBaseType === 'cta' && (
            <div className="space-y-4">
              <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase">Judul Ajakan Akhir</label><input type="text" value={config[activeTab].title} onChange={(e) => updateSectionData(activeTab, 'title', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm font-bold text-slate-800 outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/></div>
              <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase">Subjudul</label><RichTextArea value={config[activeTab].subtitle} onChange={(val) => updateSectionData(activeTab, 'subtitle', val)} rows={3}/></div>
              <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase">Teks Tombol</label><input type="text" value={config[activeTab].btnText} onChange={(e) => updateSectionData(activeTab, 'btnText', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm font-semibold outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/></div>
            </div>
          )}

          {activeBaseType === 'text_block' && (
            <div className="space-y-4">
                <div className="space-y-2 mb-6 p-4 bg-slate-100 border border-slate-200 rounded-xl">
                    <label className="text-[11px] font-extrabold text-slate-700 uppercase block mb-2 tracking-wider">Perataan Teks</label>
                    <select value={config[activeTab].align || 'left'} onChange={(e) => updateSectionData(activeTab, 'align', e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white font-bold text-slate-800 outline-none focus:border-red-500 transition-all">
                        <option value="left">Rata Kiri</option>
                        <option value="center">Rata Tengah</option>
                        <option value="right">Rata Kanan</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Judul (Opsional)</label>
                    <input type="text" value={config[activeTab].title || ''} onChange={(e) => updateSectionData(activeTab, 'title', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm font-bold outline-none focus:border-red-500" placeholder="Kosongkan jika tidak perlu judul"/>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Isi Teks Bebas</label>
                    <RichTextArea value={config[activeTab].content} onChange={(val) => updateSectionData(activeTab, 'content', val)} rows={8} />
                </div>
            </div>
          )}

          {activeBaseType === 'custom_html' && (
            <div className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-800 text-sm font-medium leading-relaxed">
                    Section ini berguna untuk menyisipkan Script API atau Embed HTML pihak ketiga (seperti form OrderOnline, Scalev, atau Berdu).
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Kode HTML / Script</label>
                    <textarea value={config[activeTab].htmlCode} onChange={(e) => updateSectionData(activeTab, 'htmlCode', e.target.value)} rows={15} className="w-full bg-slate-900 text-emerald-400 font-mono text-[13px] p-4 rounded-xl border border-slate-700 outline-none focus:border-red-500 resize-y" placeholder="<!-- Paste script di sini -->" />
                </div>
            </div>
          )}

          {activeBaseType === 'spacer' && (
            <div className="space-y-4">
                <div className="space-y-2 mb-6 p-4 bg-slate-100 border border-slate-200 rounded-xl">
                    <label className="text-[11px] font-extrabold text-slate-700 uppercase block mb-2 tracking-wider">Tinggi Spasi / Jarak</label>
                    <select value={config[activeTab].height || '40px'} onChange={(e) => updateSectionData(activeTab, 'height', e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-white font-bold text-slate-800 outline-none focus:border-red-500 transition-all">
                        <option value="20px">Kecil (20px)</option>
                        <option value="40px">Sedang (40px)</option>
                        <option value="80px">Besar (80px)</option>
                        <option value="120px">Sangat Besar (120px)</option>
                    </select>
                </div>
            </div>
          )}

          {activeTab === 'footer' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <label className="text-xs font-extrabold text-slate-800 uppercase block border-b border-slate-200 pb-2">Informasi Bawah Web (Disclaimer)</label>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500">Teks Legal/Deskripsi</label>
                  <RichTextArea value={config.footer.description || ''} onChange={(val) => updateSectionData('footer', 'description', val)} rows={4}/>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500">Teks Hak Cipta</label>
                  <input type="text" value={config.footer.copyright || ''} onChange={(e) => updateSectionData('footer', 'copyright', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl p-3 text-[13px] outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"/>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      <div className="hidden lg:flex flex-1 flex-col relative bg-slate-900 overflow-hidden">
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 flex bg-white/10 backdrop-blur-xl rounded-full shadow-2xl p-1 border border-white/20">
          <button onClick={() => setPreviewMode('desktop')} className={`px-5 py-2 rounded-full flex items-center gap-2 text-sm font-semibold transition-all ${previewMode === 'desktop' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}><Monitor className="w-4 h-4" /> PC View</button>
          <button onClick={() => setPreviewMode('mobile')} className={`px-5 py-2 rounded-full flex items-center gap-2 text-sm font-semibold transition-all ${previewMode === 'mobile' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}><Smartphone className="w-4 h-4" /> Mobile</button>
        </div>
        <div className="flex-1 w-full h-full flex items-center justify-center p-6 pt-24 z-10">
          <div className={`bg-white transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col relative ${previewMode === 'mobile' ? 'w-[375px] h-[812px] rounded-[3rem] border-[14px] border-slate-800 overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]' : 'w-[96%] h-[96%] rounded-2xl border border-slate-700/50 overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)]'}`}>
            {previewMode === 'desktop' && (
              <div className="h-12 bg-slate-100 border-b border-slate-200 flex items-center px-4 gap-4 shrink-0">
                <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-400"></div><div className="w-3 h-3 rounded-full bg-amber-400"></div><div className="w-3 h-3 rounded-full bg-green-400"></div></div>
                <div className="flex-1 bg-white border border-slate-200 rounded-lg h-7 max-w-md mx-auto text-[11px] text-slate-400 font-mono flex items-center px-3 justify-center">Sales Funnel Meta Ads View</div>
              </div>
            )}
            {previewMode === 'mobile' && (
               <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-50 pointer-events-none">
                 <div className="w-32 h-full bg-slate-800 rounded-b-2xl"></div>
               </div>
            )}
            <iframe ref={iframeRef} className="w-full flex-1 bg-[#f1f5f9] border-0" title="Live Preview" sandbox="allow-scripts allow-same-origin"/>
          </div>
        </div>
      </div>

      {showExportModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-extrabold text-xl flex items-center gap-2 text-slate-800"><Code className="w-5 h-5 text-red-600"/> Ekspor Kode HTML (Blogger)</h3>
              <button onClick={() => setShowExportModal(false)} className="text-slate-400 hover:text-slate-900 bg-white shadow-sm border border-slate-100 p-2 rounded-full transition-all hover:bg-slate-50">&times;</button>
            </div>
            <div className="p-6 space-y-6">
              <div className="bg-red-50 border border-red-100 rounded-2xl p-5 flex gap-4 text-red-900 shadow-inner">
                <Info className="w-6 h-6 shrink-0 text-red-600" />
                <div>
                  <p className="font-bold mb-2">Cara Pasang di Blogger:</p>
                  <ol className="list-decimal pl-4 space-y-2 text-[13px] leading-relaxed font-medium opacity-90">
                    <li>Buka menu <strong>Halaman (Pages)</strong> di Blogger Anda.</li>
                    <li>Buat halaman baru lalu ubah ke mode <strong>Tampilan HTML</strong> (Bukan Menulis).</li>
                    <li>Paste kode di bawah ini, lalu Publikasikan.</li>
                    <li>Selesai! Landing Page ini siap digunakan untuk iklan (tanpa *sidebar*).</li>
                  </ol>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={handleCopyCode} className={`flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 transition-all shadow-sm ${copySuccess ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white hover:border-red-500 hover:bg-red-50 hover:text-red-700 text-slate-700'}`}>
                  {copySuccess ? <CheckCircle2 className="w-8 h-8 text-emerald-500" /> : <Copy className="w-8 h-8 text-red-600" />}
                  <span className="font-bold text-sm">{copySuccess ? 'Tersalin!' : 'Copy Kode HTML'}</span>
                </button>
                <button onClick={handleDownloadCode} className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 border-slate-200 bg-white hover:border-red-500 hover:bg-red-50 hover:text-red-700 text-slate-700 transition-all shadow-sm">
                  <Download className="w-8 h-8 text-red-600" />
                  <span className="font-bold text-sm">Download File HTML</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}