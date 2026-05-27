import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { tools } from '../data/tools';
import { SmartLinkButton } from '../components/SmartLinkButton';
import { ArrowLeft, Share2, Expand, Settings, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const ToolDetail = () => {
  const { slug } = useParams();
  const { language, t } = useLanguage();
  const tool = tools.find(t => t.slug === slug);

  const [isRunning, setIsRunning] = useState(false);

  if (!tool) {
    return (
      <div className="text-center py-24 px-6 bg-dots min-h-screen flex flex-col items-center justify-center">
        <div className="text-8xl font-display font-black text-slate-200 mb-4 tracking-tighter italic">404</div>
        <h1 className="text-3xl font-display font-black mb-8 italic">{t('tool.not_found')}</h1>
        <p className="text-slate-500 max-w-md mx-auto mb-10 text-sm font-semibold">{t('tool.not_found.desc')}</p>
        <Link to="/" className="bg-brand-navy text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl hover:bg-brand-yellow hover:text-brand-navy transition-all italic">
          {t('tool.return')}
        </Link>
      </div>
    );
  }

  const toolName = language === 'fr' ? tool.name_fr : tool.name_en;
  const toolDesc = language === 'fr' ? tool.description_fr : tool.description_en;
  const toolArticle = language === 'fr' ? tool.article_fr : tool.article_en;

  const handleRun = () => {
    setIsRunning(true);
    console.log(`Executing ${toolName}...`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
       <header className="h-20 border-b border-slate-100 flex items-center justify-between px-6 md:px-12 bg-white/80 backdrop-blur-xl sticky top-0 z-40">
        <Link to="/" className="flex items-center gap-3 text-slate-400 hover:text-brand-navy transition-all group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-display font-black text-[11px] uppercase tracking-[0.2em] italic">{t('tool.back')}</span>
        </Link>
        <div className="flex items-center gap-6">
          <button className="p-3 text-slate-400 hover:text-brand-red transition-all"><Share2 className="w-5 h-5" /></button>
          <button className="hidden md:flex bg-slate-900 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all">
            {t('tool.share')}
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto w-full py-8 md:py-16 md:px-12 space-y-12">
        {/* Tool Container */}
        <section className="bg-white border-y md:border md:rounded-[2.5rem] overflow-hidden shadow-[0_30px_100px_-20px_rgba(26,51,101,0.12)] relative border-slate-100">
          <div className="aspect-video bg-brand-navy relative flex items-center justify-center group">
            <div className="absolute inset-0 bg-dots opacity-10" />
            
            {isRunning && tool.engineUrl ? (
              <iframe 
                src={tool.engineUrl} 
                className="absolute inset-0 w-full h-full border-none z-20 bg-white animate-fade-in"
                title={toolName}
              />
            ) : (
              <div className="relative z-10 text-center p-8 md:p-16">
                <div className="w-20 h-20 md:w-28 md:h-28 bg-brand-yellow rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_20px_50px_rgba(255,187,0,0.3)] animate-bounce-slow">
                   <div className="text-brand-navy text-4xl md:text-6xl font-display font-black italic">{toolName[0]}</div>
                </div>
                <h1 className="text-3xl md:text-7xl font-display font-black mb-4 tracking-tighter leading-none italic text-white line-clamp-2">
                  {toolName}
                </h1>
                <p className="text-white/50 text-sm md:text-xl mb-12 max-w-lg mx-auto font-medium">
                  {toolDesc}
                </p>
                
                <SmartLinkButton 
                  onClick={handleRun}
                  className="bg-brand-red hover:bg-white hover:text-brand-red shadow-2xl shadow-brand-red/30 px-12 py-6 rounded-[2rem] text-lg font-black italic transition-all scale-110 active:scale-95"
                >
                  {t('tool.init_engine')}
                </SmartLinkButton>
              </div>
            )}
            
            <button className="absolute bottom-6 right-6 p-4 bg-white/10 backdrop-blur-md rounded-2xl text-white/50 hover:text-white transition-all border border-white/10 z-30">
              <Expand className="w-6 h-6" />
            </button>
          </div>
          
          <div className="p-6 md:p-10 bg-white flex flex-col md:flex-row items-center justify-between border-t border-slate-50 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-brand-red shadow-[0_0_12px_rgba(255,67,67,0.8)] animate-pulse" />
              <div className="flex flex-col">
                <span className="text-[11px] font-black text-brand-navy uppercase tracking-[0.2em] italic">
                  {t('tool.status')}
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {t('tool.meta')}
                </span>
              </div>
            </div>
            <div className="flex gap-10 font-mono text-[11px] font-black text-slate-300">
               <div className="flex flex-col items-center">
                  <span className="text-brand-navy">{t('tool.fps')}</span>
                  <span className="text-[9px]">{t('tool.fps_sub')}</span>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-brand-navy">{t('tool.latency')}</span>
                  <span className="text-[9px]">{t('tool.latency_sub')}</span>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-brand-navy">{t('tool.secure')}</span>
                  <span className="text-[9px]">{t('tool.secure_sub')}</span>
               </div>
            </div>
          </div>
        </section>

        {/* SEO Article Area */}
        <section className="px-6 py-16 md:p-20 bg-white md:rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-[0.03]">
             <TrendingUp className="w-64 h-64 text-brand-navy" />
          </div>
          <article className="prose prose-slate prose-lg max-w-none prose-headings:font-display prose-headings:font-black prose-headings:italic prose-headings:tracking-tighter prose-h2:text-4xl md:prose-h2:text-6xl prose-h2:text-brand-navy prose-p:text-slate-500 prose-p:leading-relaxed first:prose-h2:mt-0">
            <div dangerouslySetInnerHTML={{ __html: toolArticle }} />
          </article>
        </section>

        <div className="py-24 border-t border-slate-200 text-center px-6">
           <p className="text-slate-400 font-black text-[11px] uppercase tracking-[0.35em] mb-10 italic">
             {t('tool.related')}
           </p>
           <Link to="/" className="inline-flex items-center gap-4 text-brand-navy font-black text-lg hover:text-brand-yellow transition-all group">
              <ArrowLeft className="w-6 h-6 group-hover:-translate-x-2 transition-transform" />
              {t('tool.back_grid')}
           </Link>
        </div>
      </div>
    </div>
  );
};
