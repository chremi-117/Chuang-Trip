import React, { useState, useEffect, useRef } from 'react';
import { Camera, Trash2, Calculator, Users, Plus, X } from 'lucide-react';
import { Expense, Traveler } from '../types';
import { compressImage, safeCalculate } from '../utils';

const Wallet: React.FC = () => {
  const [activeView, setActiveView] = useState<'expenses' | 'settlement'>('expenses');
  
  // State
  const [calcInput, setCalcInput] = useState('');
  const [calcResult, setCalcResult] = useState<number | string>(0);
  const [rate, setRate] = useState(41.5);
  
  const [itemInput, setItemInput] = useState('');
  const [priceInput, setPriceInput] = useState('');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [travelers, setTravelers] = useState<Traveler[]>([]);
  
  // New Expense Split State
  const [selectedPayer, setSelectedPayer] = useState<string>('');
  const [selectedSplit, setSelectedSplit] = useState<string[]>([]); // IDs
  const [showTravelerModal, setShowTravelerModal] = useState(false);
  const [newTravelerName, setNewTravelerName] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load Initial Data
  useEffect(() => {
    const savedExpenses = localStorage.getItem('trip_expenses');
    const savedRate = localStorage.getItem('exchange_rate');
    const savedTravelers = localStorage.getItem('trip_travelers');
    
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
    if (savedRate) setRate(parseFloat(savedRate));
    if (savedTravelers) {
      const t = JSON.parse(savedTravelers);
      setTravelers(t);
      // Default selections
      if (t.length > 0) {
        setSelectedPayer(t[0].id);
        setSelectedSplit(t.map((p: Traveler) => p.id));
      }
    } else {
      // Default Travelers if none exist
      const defaults = [
        { id: '1', name: 'Remi' },
        { id: '2', name: 'Catherine' }
      ];
      setTravelers(defaults);
      setSelectedPayer('1');
      setSelectedSplit(['1', '2']);
    }
  }, []);

  // Persistence
  useEffect(() => {
    localStorage.setItem('trip_expenses', JSON.stringify(expenses));
    localStorage.setItem('exchange_rate', rate.toString());
    localStorage.setItem('trip_travelers', JSON.stringify(travelers));
  }, [expenses, rate, travelers]);

  // Handlers
  const handleAddTraveler = () => {
    if (!newTravelerName.trim()) return;
    const newT = { id: Date.now().toString(), name: newTravelerName };
    const newTravelers = [...travelers, newT];
    setTravelers(newTravelers);
    setNewTravelerName('');
    // Auto add to split list
    setSelectedSplit(prev => [...prev, newT.id]);
  };

  const handleCalculate = () => {
    const res = safeCalculate(calcInput);
    setCalcResult(res);
  };

  const handleAddExpense = async () => {
    if (!itemInput || !priceInput || !selectedPayer || selectedSplit.length === 0) return;
    
    let imageBase64 = undefined;
    if (fileInputRef.current?.files?.[0]) {
        try {
            imageBase64 = await compressImage(fileInputRef.current.files[0]);
        } catch (e) {
            console.error("Image error", e);
        }
    }

    const newExpense: Expense = {
        id: Date.now().toString(),
        item: itemInput,
        amountGBP: parseFloat(priceInput),
        timestamp: Date.now(),
        image: imageBase64,
        payerId: selectedPayer,
        splitWith: selectedSplit
    };

    setExpenses([newExpense, ...expenses]);
    setItemInput('');
    setPriceInput('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const totalGBP = expenses.reduce((sum, e) => sum + e.amountGBP, 0);

  // Settlement Logic
  const calculateBalances = () => {
    const balances: { [key: string]: number } = {};
    travelers.forEach(t => balances[t.id] = 0);

    expenses.forEach(exp => {
        // Who paid gets positive balance
        if (balances[exp.payerId] !== undefined) {
             balances[exp.payerId] += exp.amountGBP;
        }

        // Who consumed gets negative balance
        const splitCount = exp.splitWith.length;
        if (splitCount > 0) {
            const share = exp.amountGBP / splitCount;
            exp.splitWith.forEach(personId => {
                 if (balances[personId] !== undefined) {
                     balances[personId] -= share;
                 }
            });
        }
    });
    return balances;
  };

  const balances = calculateBalances();

  return (
    <div className="pb-12 px-4 pt-4">
      
      {/* View Toggle */}
      <div className="flex border-2 border-ink mb-6 bg-paper-light">
          <button 
            onClick={() => setActiveView('expenses')}
            className={`flex-1 py-2 font-condensed font-bold uppercase text-sm ${activeView === 'expenses' ? 'bg-ink text-paper' : 'text-ink'}`}
          >
              Expenses
          </button>
          <button 
            onClick={() => setActiveView('settlement')}
            className={`flex-1 py-2 font-condensed font-bold uppercase text-sm ${activeView === 'settlement' ? 'bg-ink text-paper' : 'text-ink border-l border-ink'}`}
          >
              Settlement
          </button>
      </div>

      {activeView === 'expenses' ? (
        <>
            {/* Travelers Config Button */}
            <div className="flex justify-end mb-2">
                <button 
                    onClick={() => setShowTravelerModal(!showTravelerModal)}
                    className="text-[10px] uppercase font-bold flex items-center gap-1 text-stamp border border-stamp px-2 py-1 rounded hover:bg-stamp hover:text-white transition"
                >
                    <Users size={12} /> Manage Travelers
                </button>
            </div>

            {/* Travelers Modal */}
            {showTravelerModal && (
                <div className="mb-4 border-2 border-ink border-dashed p-3 bg-paper-dark animate-receipt-entry">
                    <h4 className="font-condensed font-bold uppercase mb-2">Travel Group</h4>
                    <div className="flex flex-wrap gap-2 mb-3">
                        {travelers.map(t => (
                            <div key={t.id} className="bg-white px-2 py-1 border border-ink text-xs font-typewriter flex items-center gap-2">
                                {t.name}
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input 
                            value={newTravelerName}
                            onChange={(e) => setNewTravelerName(e.target.value)}
                            placeholder="Name"
                            className="flex-1 bg-white border border-ink px-2 text-sm font-typewriter"
                        />
                        <button onClick={handleAddTraveler} className="bg-ink text-paper px-2 font-bold text-xs uppercase">Add</button>
                    </div>
                </div>
            )}

            {/* Calculator */}
            <div className="mb-6 border-2 border-ink p-1">
                <div className="border border-ink p-2 bg-paper-light">
                    <div className="flex gap-2 mb-2">
                        <input 
                            type="text" 
                            value={calcInput}
                            onChange={(e) => setCalcInput(e.target.value)}
                            placeholder="Calc..."
                            className="flex-1 bg-white/50 border border-ink px-2 py-1 font-typewriter text-sm uppercase focus:outline-none"
                        />
                         <input 
                            type="number" 
                            value={rate} 
                            onChange={(e) => setRate(parseFloat(e.target.value))}
                            className="w-12 bg-transparent border border-ink text-center font-bold text-stamp text-sm"
                            title="Rate"
                        />
                        <button 
                            onClick={handleCalculate}
                            className="bg-ink text-paper px-2 font-bold border border-ink text-xs"
                        >
                            ENT
                        </button>
                    </div>
                    <div className="text-right border-t border-ink border-dashed pt-1">
                        <span className="text-lg font-stamp text-stamp font-bold">
                            {typeof calcResult === 'number' ? `NT$ ${(calcResult * rate).toFixed(0)}` : calcResult}
                        </span>
                    </div>
                </div>
            </div>

            {/* Add Entry Form */}
            <div className="mb-6 border-b-2 border-ink border-dashed pb-6">
                <div className="grid grid-cols-6 gap-2 mb-2">
                    <div className="col-span-4">
                        <label className="text-[9px] uppercase font-bold block mb-1">Description</label>
                        <input 
                            type="text" 
                            value={itemInput}
                            onChange={e => setItemInput(e.target.value)}
                            className="w-full bg-transparent border-b border-ink font-typewriter focus:outline-none"
                        />
                    </div>
                    <div className="col-span-2">
                        <label className="text-[9px] uppercase font-bold block mb-1">Amount (£)</label>
                        <input 
                            type="number" 
                            value={priceInput}
                            onChange={e => setPriceInput(e.target.value)}
                            className="w-full bg-transparent border-b border-ink font-typewriter text-right focus:outline-none"
                        />
                    </div>
                </div>

                {/* Split Logic UI */}
                <div className="grid grid-cols-2 gap-4 mt-3 mb-3">
                    <div>
                        <label className="text-[9px] uppercase font-bold block mb-1 text-ink/70">Paid By</label>
                        <select 
                            value={selectedPayer}
                            onChange={(e) => {
                                setSelectedPayer(e.target.value);
                                // Auto check the payer in split if not checked
                                if (!selectedSplit.includes(e.target.value)) {
                                     setSelectedSplit([...selectedSplit, e.target.value]);
                                }
                            }}
                            className="w-full bg-transparent border border-ink text-xs font-typewriter p-1"
                        >
                            {travelers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="text-[9px] uppercase font-bold block mb-1 text-ink/70">For Whom?</label>
                        <div className="flex flex-wrap gap-2">
                            {travelers.map(t => (
                                <button
                                    key={t.id}
                                    onClick={() => {
                                        if (selectedSplit.includes(t.id)) {
                                            setSelectedSplit(selectedSplit.filter(id => id !== t.id));
                                        } else {
                                            setSelectedSplit([...selectedSplit, t.id]);
                                        }
                                    }}
                                    className={`text-[10px] border px-1 ${selectedSplit.includes(t.id) ? 'bg-ink text-paper border-ink' : 'bg-transparent text-ink border-ink/30'}`}
                                >
                                    {t.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex justify-between items-center mt-3">
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className={`text-[10px] uppercase font-bold border border-ink px-2 py-1 flex items-center gap-1 ${fileInputRef.current?.files?.[0] ? 'bg-ink text-paper' : 'hover:bg-ink/10'}`}
                    >
                        <Camera size={12} /> {fileInputRef.current?.files?.[0] ? 'IMG OK' : 'Attach'}
                    </button>
                    <input type="file" ref={fileInputRef} accept="image/*" className="hidden" />
                    
                    <button 
                        onClick={handleAddExpense}
                        className="font-condensed font-bold uppercase text-sm border-2 border-ink px-4 py-1 hover:bg-ink hover:text-paper transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-[2px]"
                    >
                        Add Item
                    </button>
                </div>
            </div>

            {/* Expense List */}
            <div className="">
                <div className="flex justify-between items-end py-2 border-b-2 border-ink border-dashed bg-ink/5 px-2">
                    <h3 className="font-condensed font-bold uppercase">Transactions</h3>
                    <div className="font-stamp text-stamp text-xl font-bold">£{totalGBP.toFixed(2)}</div>
                </div>

                <div className="min-h-[200px] bg-[linear-gradient(transparent_23px,#1F3A5F_24px)] bg-[length:100%_24px]">
                    {expenses.map((exp, idx) => {
                        const payerName = travelers.find(t => t.id === exp.payerId)?.name || '?';
                        return (
                            <div key={exp.id} className="flex items-center h-[24px] px-2 group animate-receipt-entry" style={{ animationDelay: `${idx * 0.05}s` }}>
                                <div className="w-6 font-stamp text-stamp text-sm">{idx + 1}</div>
                                <div className="flex-1 font-typewriter text-xs truncate uppercase pr-2 flex items-center gap-2">
                                    <span>{exp.item}</span>
                                    <span className="text-[8px] bg-ink/10 px-1 rounded text-ink/60">{payerName} pd</span>
                                </div>
                                <div className="w-16 text-right font-typewriter text-sm font-bold">
                                    {exp.amountGBP.toFixed(2)}
                                </div>
                                <button onClick={() => deleteExpense(exp.id)} className="ml-2 text-ink/30 hover:text-stamp">
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
      ) : (
        <div className="animate-receipt-entry">
            {/* Settlement View */}
            <div className="border-2 border-ink p-4 bg-paper-light shadow-receipt relative overflow-hidden">
                <div className="absolute top-2 right-2 rotate-[15deg] opacity-20 border-4 border-stamp text-stamp font-stamp text-4xl p-2 rounded">PAID</div>
                
                <h3 className="font-condensed font-bold uppercase text-xl mb-4 text-center border-b border-ink pb-2">Net Balances</h3>
                
                <div className="space-y-4">
                    {Object.entries(balances).map(([id, amount]) => {
                        const person = travelers.find(t => t.id === id);
                        if (!person) return null;
                        const isOwed = amount > 0;
                        return (
                            <div key={id} className="flex justify-between items-center border-b border-ink/20 pb-2">
                                <span className="font-typewriter font-bold uppercase">{person.name}</span>
                                <div className={`font-mono font-bold ${isOwed ? 'text-green-700' : 'text-stamp'}`}>
                                    {isOwed ? '+' : ''}{amount.toFixed(2)}
                                    <span className="text-[10px] text-ink/50 ml-1">
                                        {isOwed ? '(Gets back)' : '(Owes)'}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-8 pt-4 border-t-2 border-ink border-dashed text-center">
                    <p className="font-script text-ink/60">"Good accounts make good friends"</p>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default Wallet;