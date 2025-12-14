import React, { useState } from 'react';
import { CloudRain, Phone, Copy, Download, Upload, Check } from 'lucide-react';

const Info: React.FC = () => {
  const [dataString, setDataString] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);
  const [importStatus, setImportStatus] = useState('');

  const handleExport = () => {
    const allData = {
      trip_itinerary: localStorage.getItem('trip_itinerary'),
      trip_expenses: localStorage.getItem('trip_expenses'),
      trip_checklist_v2: localStorage.getItem('trip_checklist_v2'),
      trip_notes_v2: localStorage.getItem('trip_notes_v2'),
      trip_travelers: localStorage.getItem('trip_travelers'),
    };
    const encoded = btoa(JSON.stringify(allData));
    setDataString(encoded);
    setImportStatus('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(dataString);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleImport = () => {
    try {
      if (!dataString) return;
      const decoded = JSON.parse(atob(dataString));
      
      if (decoded.trip_itinerary) localStorage.setItem('trip_itinerary', decoded.trip_itinerary);
      if (decoded.trip_expenses) localStorage.setItem('trip_expenses', decoded.trip_expenses);
      if (decoded.trip_checklist_v2) localStorage.setItem('trip_checklist_v2', decoded.trip_checklist_v2);
      if (decoded.trip_notes_v2) localStorage.setItem('trip_notes_v2', decoded.trip_notes_v2);
      if (decoded.trip_travelers) localStorage.setItem('trip_travelers', decoded.trip_travelers);
      
      setImportStatus('Success! Refreshing...');
      setTimeout(() => window.location.reload(), 1000);
    } catch (e) {
      setImportStatus('Invalid Data Code');
    }
  };

  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      
      {/* Notice Box */}
      <div className="border-2 border-ink p-4 text-center">
        <h3 className="font-condensed font-bold uppercase text-xl mb-1">Weather Forecast</h3>
        <p className="font-typewriter text-xs mb-3">Service provided by Met Office</p>
        <a href="https://www.metoffice.gov.uk/" target="_blank" rel="noreferrer" className="inline-block border border-ink px-4 py-2 hover:bg-ink hover:text-paper transition">
             <div className="flex items-center gap-2">
                 <CloudRain size={16} />
                 <span className="font-bold text-sm uppercase">Check Now</span>
             </div>
        </a>
      </div>

      {/* Emergency Table */}
      <div className="border-2 border-ink">
        <div className="bg-ink text-paper text-center py-1 font-condensed font-bold uppercase text-sm">
            Emergency Contacts
        </div>
        <div className="grid grid-cols-2 text-center font-typewriter text-sm">
            <div className="p-2 border-r border-b border-ink">Police/Amb</div>
            <div className="p-2 border-b border-ink font-bold text-stamp">999</div>
            
            <div className="p-2 border-r border-b border-ink">Non-Urg</div>
            <div className="p-2 border-b border-ink font-bold">101</div>
            
            <div className="col-span-2 p-2 bg-ink/5">
                <div className="text-[9px] uppercase mb-1">Taiwan Office</div>
                <a href="tel:+442078812650" className="font-bold underline text-ink">+44-20-7881-2650</a>
            </div>
        </div>
      </div>

      {/* Sync Section */}
      <div className="border-2 border-ink p-4 bg-paper-light">
          <h3 className="font-condensed font-bold uppercase text-sm mb-2 text-center">Data Sync</h3>
          <p className="text-[10px] text-center mb-3 text-ink/60">
              To share trip plans with Remi/Catherine, export the code and send it to them.
          </p>
          
          <textarea 
            className="w-full h-20 text-[10px] font-mono border border-ink p-2 mb-2 bg-white"
            value={dataString}
            onChange={(e) => setDataString(e.target.value)}
            placeholder="Paste trip data code here..."
          />
          
          <div className="flex gap-2">
              <button onClick={handleExport} className="flex-1 bg-ink text-paper py-2 text-xs font-bold uppercase flex items-center justify-center gap-1">
                  <Download size={14} /> Export
              </button>
              <button onClick={handleCopy} className="flex-1 bg-white text-ink border border-ink py-2 text-xs font-bold uppercase flex items-center justify-center gap-1">
                  {copySuccess ? <Check size={14} /> : <Copy size={14} />} Copy
              </button>
              <button onClick={handleImport} className="flex-1 bg-stamp text-paper py-2 text-xs font-bold uppercase flex items-center justify-center gap-1">
                  <Upload size={14} /> Import
              </button>
          </div>
          {importStatus && <p className="text-center text-xs font-bold mt-2 text-stamp">{importStatus}</p>}
      </div>

      {/* Fine Print */}
      <div className="text-[10px] font-typewriter text-justify leading-tight opacity-70">
        <p className="mb-2"><strong>TERMS & CONDITIONS:</strong> UK Standard Voltage is 230V (Type G). All cash exceeding €10,000 must be declared. </p>
        <p className="mb-2"><strong>WARNING:</strong> Pickpockets operate in this area. Please keep valuables secure on your front.</p>
        <p><strong>GRATUITY:</strong> Most museums suggest a £5 donation. Stand right on escalators.</p>
      </div>

    </div>
  );
};

export default Info;