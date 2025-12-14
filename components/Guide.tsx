import React from 'react';
import { GUIDE_CONTENT } from '../data';

const Guide: React.FC = () => {
  return (
    <div className="pb-24 px-4 pt-6 max-w-2xl mx-auto space-y-8">
      
      <div className="text-center mb-6">
        <h2 className="font-condensed text-3xl font-bold uppercase border-b-2 border-ink inline-block pb-1">Travel Vouchers</h2>
      </div>

      {Object.entries(GUIDE_CONTENT).map(([key, item]) => (
        <div key={key} className="relative border-2 border-ink bg-paper-light p-1 shadow-receipt">
           {/* Perforated Edge Left */}
           <div className="absolute left-[-6px] top-0 bottom-0 w-[12px] flex flex-col justify-between overflow-hidden z-10">
               {Array.from({length: 12}).map((_, i) => <div key={i} className="w-3 h-3 rounded-full bg-paper -ml-2 mb-2 border border-ink"></div>)}
           </div>

           <div className="border border-ink p-4 ml-2 bg-white/40">
                <div className="flex justify-between items-start border-b border-ink border-dashed pb-2 mb-2">
                    <h3 className="font-condensed font-bold text-xl uppercase leading-none max-w-[80%]">
                        {item.title}
                    </h3>
                    <span className="font-stamp text-stamp text-lg font-bold">ADMIT 1</span>
                </div>
                
                <p className="font-typewriter text-xs text-justify leading-relaxed mb-4">
                    {item.desc}
                </p>

                <div className="bg-ink/5 p-2 border border-ink border-dashed">
                    <span className="block text-[9px] uppercase font-bold mb-1">Tips:</span>
                    <p className="font-script text-lg text-ink leading-tight">{item.tips}</p>
                </div>

                <div className="mt-2 text-right">
                    <span className="text-[8px] font-mono tracking-widest text-ink/50">SERIES NO. {Math.floor(Math.random() * 900000) + 100000}</span>
                </div>
           </div>
        </div>
      ))}
      
    </div>
  );
};

export default Guide;