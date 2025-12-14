import React, { useState, useRef, useEffect } from 'react';
import { ITINERARY_DATA } from '../data';
import { Navigation, Edit2, Save, Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { ItineraryStop, DailyItinerary } from '../types';

const Plan: React.FC = () => {
  // Initialize state with localStorage or fallback to data.ts
  const [itinerary, setItinerary] = useState<DailyItinerary[]>(() => {
    const saved = localStorage.getItem('trip_itinerary');
    return saved ? JSON.parse(saved) : ITINERARY_DATA;
  });

  const [selectedDate, setSelectedDate] = useState(itinerary[0].date);
  const [isEditing, setIsEditing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Save to local storage whenever itinerary changes
  useEffect(() => {
    localStorage.setItem('trip_itinerary', JSON.stringify(itinerary));
  }, [itinerary]);

  const currentDayIndex = itinerary.findIndex(d => d.date === selectedDate);
  const currentDay = itinerary[currentDayIndex];

  // Auto scroll
  useEffect(() => {
      // Basic alignment logic could go here
  }, [selectedDate]);

  // Handlers for editing
  const updateStop = (stopId: string, field: keyof ItineraryStop, value: string) => {
    if (!currentDay) return;
    const updatedStops = currentDay.stops.map(stop => 
      stop.id === stopId ? { ...stop, [field]: value } : stop
    );
    updateItinerary(updatedStops);
  };

  const deleteStop = (stopId: string) => {
    if (!currentDay) return;
    const updatedStops = currentDay.stops.filter(stop => stop.id !== stopId);
    updateItinerary(updatedStops);
  };

  const moveStop = (index: number, direction: -1 | 1) => {
    if (!currentDay) return;
    const newStops = [...currentDay.stops];
    const targetIndex = index + direction;
    
    if (targetIndex < 0 || targetIndex >= newStops.length) return;
    
    // Swap
    [newStops[index], newStops[targetIndex]] = [newStops[targetIndex], newStops[index]];
    updateItinerary(newStops);
  };

  const addStop = () => {
    if (!currentDay) return;
    const newStop: ItineraryStop = {
      id: Date.now().toString(),
      name: "New Stop",
      enName: "Description",
      time: "00:00",
      type: "spot",
      transportMethod: ""
    };
    updateItinerary([...currentDay.stops, newStop]);
  };

  const updateItinerary = (newStops: ItineraryStop[]) => {
    const newItinerary = [...itinerary];
    newItinerary[currentDayIndex] = { ...currentDay, stops: newStops };
    setItinerary(newItinerary);
  };

  return (
    <div className="pb-6">
      {/* Date Selector Strip */}
      <div className="sticky top-0 z-20 bg-paper/95 backdrop-blur-sm border-b-2 border-ink border-dashed py-2 flex items-center justify-between px-2">
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-2 px-2 no-scrollbar items-center flex-1"
        >
          {itinerary.map((day) => (
            <button
              key={day.date}
              onClick={() => setSelectedDate(day.date)}
              className={`flex flex-col items-center min-w-[60px] p-1 border border-ink transition-all ${
                selectedDate === day.date
                  ? 'bg-ink text-paper shadow-[2px_2px_0px_0px_rgba(192,78,62,1)] scale-105'
                  : 'bg-paper text-ink/60 hover:text-ink'
              }`}
            >
              <span className="text-[9px] font-bold font-condensed uppercase">{day.city}</span>
              <span className="text-sm font-bold font-typewriter">{day.date}</span>
            </button>
          ))}
        </div>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className={`ml-2 p-2 rounded-full border border-ink ${isEditing ? 'bg-stamp text-paper' : 'bg-paper text-ink'}`}
        >
          {isEditing ? <Save size={16} /> : <Edit2 size={16} />}
        </button>
      </div>

      {/* Receipt Lines */}
      <div className="px-4 py-6">
        {currentDay ? (
          <div className="space-y-0">
            {currentDay.stops.map((stop: ItineraryStop, idx) => (
              <div key={stop.id} className="relative py-4 border-b border-ink border-dashed last:border-0 group animate-receipt-entry" style={{ animationDelay: `${idx * 0.05}s` }}>
                
                <div className="flex justify-between items-baseline mb-1">
                    <div className="flex items-center gap-2 flex-1">
                        <span className="font-stamp text-stamp text-lg font-bold w-8">
                            {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </span>
                        {isEditing ? (
                          <input 
                            value={stop.name}
                            onChange={(e) => updateStop(stop.id, 'name', e.target.value)}
                            className="bg-white/50 border-b border-ink font-condensed font-bold text-lg text-ink uppercase w-full mr-2"
                          />
                        ) : (
                          <h3 className="font-condensed font-bold text-lg text-ink uppercase leading-none">
                              {stop.name}
                          </h3>
                        )}
                    </div>
                    {isEditing ? (
                       <input 
                        value={stop.time}
                        onChange={(e) => updateStop(stop.id, 'time', e.target.value)}
                        className="bg-white/50 border-b border-ink font-typewriter font-bold text-ink text-sm w-16 text-right"
                      />
                    ) : (
                      <div className="font-typewriter font-bold text-ink text-sm">
                          {stop.time}
                      </div>
                    )}
                </div>

                <div className="pl-10 pr-2">
                    {isEditing ? (
                      <input 
                        value={stop.enName}
                        onChange={(e) => updateStop(stop.id, 'enName', e.target.value)}
                        className="bg-white/50 border-b border-ink text-xs text-ink/70 font-typewriter mb-2 uppercase w-full"
                        placeholder="Description"
                      />
                    ) : (
                      <p className="text-xs text-ink/70 font-typewriter mb-2 uppercase">{stop.enName}</p>
                    )}
                    
                    {!isEditing && stop.note && (
                        <div className="mb-2">
                            {stop.note.map((n, i) => (
                                <div key={i} className="text-[10px] text-ink flex items-start">
                                    <span className="mr-1">-</span> {n}
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="flex justify-between items-center mt-3">
                        {isEditing ? (
                          <input 
                            value={stop.transportMethod || ''}
                            onChange={(e) => updateStop(stop.id, 'transportMethod', e.target.value)}
                            className="text-[10px] bg-white/50 border border-ink px-1 w-24"
                            placeholder="Transport"
                          />
                        ) : (
                          stop.transportMethod ? (
                              <span className="text-[10px] bg-ink/10 px-1 py-0.5 border border-ink/30 uppercase">
                                  {stop.transportMethod}
                              </span>
                          ) : <span></span>
                        )}

                        <div className="flex gap-2">
                          {!isEditing && stop.link && (
                              <a 
                              href={stop.link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-[10px] font-bold uppercase text-stamp hover:underline flex items-center gap-1"
                              >
                              MAP REF <Navigation size={10} />
                              </a>
                          )}
                          {isEditing && (
                             <div className="flex items-center gap-1">
                               <button 
                                 onClick={() => moveStop(idx, -1)} 
                                 className="text-ink hover:bg-ink/10 p-1 rounded disabled:opacity-30"
                                 disabled={idx === 0}
                               >
                                 <ArrowUp size={14} />
                               </button>
                               <button 
                                 onClick={() => moveStop(idx, 1)} 
                                 className="text-ink hover:bg-ink/10 p-1 rounded disabled:opacity-30"
                                 disabled={idx === currentDay.stops.length - 1}
                               >
                                 <ArrowDown size={14} />
                               </button>
                               <div className="w-px h-4 bg-ink/20 mx-1"></div>
                               <button onClick={() => deleteStop(stop.id)} className="text-stamp hover:bg-stamp/10 p-1 rounded">
                                 <Trash2 size={14} />
                               </button>
                             </div>
                          )}
                        </div>
                    </div>
                </div>
              </div>
            ))}
            
            {isEditing && (
              <button 
                onClick={addStop}
                className="w-full py-3 border-2 border-ink border-dashed mt-4 text-ink/50 hover:text-ink hover:bg-ink/5 font-condensed uppercase font-bold flex items-center justify-center gap-2"
              >
                <Plus size={16} /> Add Stop
              </button>
            )}

            {/* Total Line Decoration */}
            <div className="mt-8 border-t-4 border-double border-ink pt-2 flex justify-between items-center">
                <span className="font-condensed uppercase text-lg">Total Stops</span>
                <span className="font-stamp text-2xl text-stamp">{currentDay.stops.length}</span>
            </div>

          </div>
        ) : (
            <div className="text-center py-20">
                <div className="font-stamp text-4xl text-ink/20 rotate-[-10deg]">VOID</div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Plan;