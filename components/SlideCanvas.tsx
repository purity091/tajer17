
import React from 'react';
import { SlideContent } from '../types';

interface SlideCanvasProps {
  content: SlideContent;
  canvasRef?: React.RefObject<HTMLDivElement>;
}

const SlideCanvas: React.FC<SlideCanvasProps> = ({ content, canvasRef }) => {
  const pColor = content.primaryColor || '#2563EB';
  const sColor = content.secondaryColor || '#0F172A';
  const bgColor = content.backgroundColor || '#FFFFFF';
  const txtColor = content.textColor || '#0F172A';

  return (
    <div
      ref={canvasRef}
      id="slide-canvas"
      className="poster-root relative w-[800px] h-[1000px] overflow-hidden shadow-2xl flex flex-col font-['IBM_Plex_Sans_Arabic',_'Tajawal',_'Cairo',_'Almarai',_sans-serif]"
      style={{ border: `1px solid ${pColor}15`, backgroundColor: bgColor, color: txtColor }}
    >
      {/* Dynamic Style Injection for User Overrides */}
      <style>{content.customCss || ''}</style>

      {/* Modern Decorative Background Elements - Subtle gradients */}
      <div className="poster-bg-decor absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Soft gradient orbs */}
        <div 
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: `radial-gradient(circle, ${pColor} 0%, transparent 70%)` }}
        />
        <div 
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{ background: `radial-gradient(circle, ${sColor} 0%, transparent 70%)` }}
        />
        {/* Subtle geometric pattern */}
        <svg width="100%" height="100%" viewBox="0 0 800 1000" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-30">
          <circle cx="700" cy="100" r="200" fill={pColor} fillOpacity="0.03" />
          <circle cx="100" cy="900" r="150" fill={sColor} fillOpacity="0.03" />
          <path d="M0 200 Q400 250 800 200 L800 300 Q400 350 0 300 Z" fill={pColor} fillOpacity="0.02" />
        </svg>
      </div>

      {/* Custom Logo - Top-right corner with modern styling */}
      {content.logoUrl && (
        <div className="absolute top-8 right-8 z-20 h-12 w-32 flex items-center justify-end">
          <img
            src={content.logoUrl}
            alt="Corporate Logo"
            className="h-full object-contain max-w-full drop-shadow-md"
          />
        </div>
      )}

      {/* Top Banner Title - Modern pill badge */}
      <div className="relative z-10 pt-12 pb-4 text-center">
        <div 
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full shadow-lg border border-slate-200/50 backdrop-blur-sm"
          style={{ backgroundColor: `${pColor}08` }}
        >
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: pColor }} />
          <h3 className="poster-top-title text-lg font-bold tracking-wide" style={{ color: pColor }}>
            {content.topTitle}
          </h3>
        </div>
      </div>

      {/* Main Hero Header - Modern card design with soft shadows */}
      <div className="relative z-10 px-10 mb-8">
        <div
          className="poster-header rounded-[35px] p-10 text-center shadow-2xl relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${pColor} 0%, ${sColor} 100%)`,
            boxShadow: `0 25px 50px -12px ${pColor}40`
          }}
        >
          {/* Subtle pattern overlay - modern waves */}
          <div className="absolute inset-0 opacity-10 mix-blend-overlay">
            <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="none">
              <path d="M0,50 C100,100 200,0 300,50 C400,100 500,50 600,100 L600,300 L0,300 Z" fill="white" />
            </svg>
          </div>
          
          {/* Sparkle decorations */}
          <div className="absolute top-6 left-8 w-3 h-3 bg-white/40 rounded-full blur-sm animate-pulse" />
          <div className="absolute bottom-6 right-8 w-2 h-2 bg-white/30 rounded-full blur-sm" />

          <h1 className="poster-header-title text-5xl font-black mb-4 leading-[1.3] relative z-20 text-white" dir="rtl">
            {content.headerTitle}
          </h1>
          <div className="h-1.5 w-24 bg-white/40 mx-auto mb-5 rounded-full" />
          <p className="poster-header-subtitle text-2xl font-medium text-white/90 relative z-20 leading-relaxed" dir="rtl">
            {content.headerSubtitle}
          </p>
        </div>
      </div>

      {/* Content Area - Airy layout with proper spacing */}
      <div className="relative z-10 flex-grow px-12 flex flex-col justify-between pb-6">

        {/* Section 1: Services/Features with Icon Cards */}
        <div className="poster-section mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div 
              className="w-1 h-8 rounded-full shadow-md"
              style={{ backgroundColor: pColor }}
            />
            <h2 
              className="text-2xl font-black"
              style={{ color: sColor }}
            >
              {content.section1Title}
            </h2>
          </div>

          <div className="flex justify-center gap-6">
            {content.section1Items.slice(0, 2).map((item, idx) => (
              <div 
                key={idx} 
                className="poster-item-card flex flex-col items-center gap-4 group cursor-pointer transition-all duration-300 hover:scale-105"
              >
                <div
                  className="poster-item-icon w-28 h-28 rounded-[35px] flex items-center justify-center shadow-xl border-3 transition-all duration-300 group-hover:shadow-2xl"
                  style={{ 
                    backgroundColor: `${pColor}08`,
                    borderColor: pColor 
                  }}
                >
                  {idx === 0 ? (
                    <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke={pColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  ) : (
                    <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke={pColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                  )}
                </div>
                <div 
                  className="poster-item-label px-6 py-2.5 rounded-full shadow-md border transition-all group-hover:shadow-lg"
                  style={{ 
                    backgroundColor: 'white',
                    borderColor: `${pColor}20`
                  }}
                >
                  <span className="font-bold text-slate-800 text-lg">{item}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Features List with Modern Card */}
        <div className="poster-section flex-grow">
          <div className="flex items-center gap-3 mb-5">
            <div 
              className="w-1 h-8 rounded-full shadow-md"
              style={{ backgroundColor: sColor }}
            />
            <h2 
              className="text-2xl font-black"
              style={{ color: sColor }}
            >
              {content.section2Title}
            </h2>
          </div>

          <div 
            className="poster-features-container rounded-[35px] p-8 relative overflow-hidden border-2 shadow-xl min-h-[200px]"
            style={{ 
              backgroundColor: 'white',
              borderColor: `${pColor}20`
            }}
          >
            {/* Subtle accent bar */}
            <div 
              className="absolute top-0 right-0 w-2 h-full rounded-r-[35px] opacity-80"
              style={{ backgroundColor: pColor }}
            />
            
            <ul className="space-y-5 pr-4">
              {content.section2Items.slice(0, 4).map((item, idx) => (
                <li key={idx} className="poster-list-item flex items-start gap-4 text-right group">
                  <div
                    className="poster-list-bullet min-w-[20px] h-[20px] rounded-full mt-1.5 flex items-center justify-center shadow-md transition-transform group-hover:scale-110"
                    style={{ 
                      backgroundColor: pColor,
                      boxShadow: `0 4px 8px ${pColor}30`
                    }}
                  >
                    <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-lg font-medium leading-relaxed" style={{ color: txtColor }}>{item}</span>
                </li>
              ))}
            </ul>
            
            {/* Decorative corner element */}
            <div 
              className="absolute bottom-4 left-4 w-16 h-16 rounded-full opacity-10"
              style={{ backgroundColor: pColor }}
            />
          </div>
        </div>

        {/* Action / CTA Area - Modern pill design */}
        <div className="flex justify-center items-center gap-6 mt-6 px-4">
          {/* QR Code Area */}
          <div className="poster-qr-area flex-shrink-0">
            <div 
              className="p-3 bg-white rounded-[30px] shadow-2xl border-2"
              style={{ borderColor: `${pColor}30` }}
            >
               <div className="w-28 h-28 bg-white relative p-2 rounded-2xl overflow-hidden">
                 <svg viewBox="0 0 100 100" className="w-full h-full">
                   <rect width="100" height="100" fill="white" />
                   {/* Modern QR pattern */}
                   <rect x="12" y="12" width="24" height="24" rx="2" fill={pColor} />
                   <rect x="64" y="12" width="24" height="24" rx="2" fill={pColor} />
                   <rect x="12" y="64" width="24" height="24" rx="2" fill={pColor} />
                   <rect x="44" y="44" width="44" height="44" rx="4" fill={pColor} opacity="0.9" />
                   {/* Center brand mark */}
                   <circle cx="50" cy="50" r="8" fill="white" />
                   <circle cx="50" cy="50" r="5" fill={pColor} />
                 </svg>
               </div>
               <div 
                  className="text-center mt-2 font-black text-xs tracking-wide"
                  style={{ color: pColor }}
                >
                  {content.qrCodeText}
               </div>
            </div>
          </div>

          {/* CTA Badge - Modern gradient pill */}
          <div
            className="poster-cta-badge text-white px-10 py-7 rounded-[35px] shadow-2xl text-center flex flex-col justify-center relative overflow-hidden min-h-[120px] flex-grow"
            style={{ 
              background: `linear-gradient(135deg, ${pColor} 0%, ${sColor} 100%)`,
              boxShadow: `0 20px 40px ${pColor}40`
            }}
          >
            {/* Shine effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
            <div className="text-base font-medium text-white/90 mb-2 relative z-10">{content.deadlineTitle}</div>
            <div className="text-4xl font-black relative z-10">{content.deadlineDate}</div>
          </div>
        </div>
      </div>

      {/* Footer - Modern clean design with brand bar */}
      <div className="poster-footer mt-auto relative z-10">
        {/* Main footer content */}
        <div 
          className="flex items-center justify-between px-10 py-6 rounded-t-[35px] shadow-lg border-t border-l border-r"
          style={{ 
            backgroundColor: 'white',
            borderColor: `${pColor}15`
          }}
        >
          {/* Right Side: Brand name */}
          <div className="flex items-center gap-3">
            <div 
              className="w-3 h-10 rounded-full shadow-md"
              style={{ backgroundColor: pColor }}
            />
            <span
              className="text-2xl font-black tracking-wide"
              style={{ color: sColor }}
            >
              {content.footerBrand || 'منصة التاجر الرقمية'}
            </span>
          </div>

          {/* Left Side: Website */}
          <div className="flex items-center gap-3">
            <span
              className="text-2xl font-bold tracking-wide px-5 py-2.5 rounded-full"
              style={{ 
                color: pColor,
                backgroundColor: `${pColor}08`
              }}
            >
              {content.footerWebsite || 'al-investor.com'}
            </span>
          </div>
        </div>

        {/* Brand Color Bar - Gradient accent */}
        <div
          className="w-full h-2"
          style={{ 
            background: `linear-gradient(90deg, ${pColor} 0%, ${sColor} 50%, ${pColor} 100%)`,
            borderRadius: '0 0 35px 35px'
          }}
        />
      </div>
    </div>
  );
};

export default SlideCanvas;
