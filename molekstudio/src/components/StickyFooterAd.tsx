export const StickyFooterAd = () => {
  return (
    <footer className="fixed bottom-16 md:bottom-0 left-0 md:left-64 right-0 h-[90px] w-full md:w-auto bg-brand-navy border-t border-white/5 flex flex-col items-center justify-center p-2 z-40 shadow-[0_-10px_50px_rgba(26,51,101,0.2)]">
      <div className="w-full max-w-[728px] h-[60px] bg-white/5 border border-white/5 rounded-xl flex items-center justify-center shadow-inner group hover:border-brand-yellow/30 transition-all cursor-pointer">
        <p className="text-white/20 text-[10px] tracking-[0.5em] font-mono font-black group-hover:text-brand-yellow transition-colors italic">STREAMS_AD_728x90_ENGINE</p>
      </div>
      <p className="text-[9px] text-white/30 mt-1 uppercase tracking-[0.3em] font-black italic">GLOBAL ADVERTISING NETWORK // <span className="text-brand-yellow/50">SECURE NODE</span></p>
    </footer>
  );
};
