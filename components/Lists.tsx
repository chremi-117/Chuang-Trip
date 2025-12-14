import React, { useState, useEffect } from 'react';
import { INITIAL_PRE_DEPARTURE_LIST } from '../data';
import { Check, Trash2, Plus, GripVertical } from 'lucide-react';
import { TodoItem, NoteItem } from '../types';

const Lists: React.FC = () => {
  const [checklist, setChecklist] = useState<TodoItem[]>([]);
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [newItemText, setNewItemText] = useState('');

  // Load data
  useEffect(() => {
    const savedChecklist = localStorage.getItem('trip_checklist_v2');
    const savedNotes = localStorage.getItem('trip_notes_v2');
    
    if (savedChecklist) {
      setChecklist(JSON.parse(savedChecklist));
    } else {
      setChecklist(INITIAL_PRE_DEPARTURE_LIST);
    }

    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    } else {
      setNotes([{ id: '1', text: '' }]);
    }
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem('trip_checklist_v2', JSON.stringify(checklist));
    localStorage.setItem('trip_notes_v2', JSON.stringify(notes));
  }, [checklist, notes]);

  // Checklist Handlers
  const toggleCheck = (id: string) => {
    setChecklist(checklist.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const addChecklistItem = () => {
    if (!newItemText.trim()) return;
    const newItem: TodoItem = {
      id: Date.now().toString(),
      text: newItemText,
      checked: false
    };
    setChecklist([...checklist, newItem]);
    setNewItemText('');
  };

  const deleteChecklistItem = (id: string) => {
    setChecklist(checklist.filter(item => item.id !== id));
  };

  // Notes Handlers
  const handleNoteChange = (id: string, text: string) => {
    setNotes(notes.map(n => n.id === id ? { ...n, text } : n));
  };

  const addNoteLine = () => {
    setNotes([...notes, { id: Date.now().toString(), text: '' }]);
  };

  const deleteNoteLine = (id: string) => {
    if (notes.length <= 1) {
        setNotes([{ id: Date.now().toString(), text: '' }]); // Keep at least one line
        return;
    }
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="pb-24 px-4 pt-6 space-y-8">
      
      {/* Order Form (Checklist) */}
      <div className="border-2 border-ink bg-white/50 p-4 relative">
        <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 bg-paper border border-ink px-2 text-[10px] font-bold uppercase">
            Pre-Departure Order
        </div>
        
        <div className="space-y-1">
            {checklist.map((item, idx) => (
                <div 
                    key={item.id} 
                    className="flex items-center hover:bg-ink/5 p-1 group"
                >
                    <div 
                        onClick={() => toggleCheck(item.id)}
                        className="w-6 h-6 border border-ink mr-3 flex items-center justify-center bg-white cursor-pointer"
                    >
                        {item.checked ? <Check size={20} className="text-stamp" /> : null}
                    </div>
                    <div className="flex-1 border-b border-ink border-dashed flex justify-between items-center">
                        <span 
                            onClick={() => toggleCheck(item.id)}
                            className={`font-typewriter uppercase text-sm cursor-pointer ${item.checked ? 'text-ink/40 line-through' : 'text-ink'}`}
                        >
                            {item.text}
                        </span>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-ink/30">
                                {100 + idx}
                            </span>
                            <button onClick={() => deleteChecklistItem(item.id)} className="text-ink/20 hover:text-stamp opacity-0 group-hover:opacity-100 transition">
                                <Trash2 size={12} />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
            
            {/* Add Item Row */}
            <div className="flex items-center p-1 mt-2">
                <div className="w-6 h-6 border border-ink/30 mr-3 flex items-center justify-center">
                    <Plus size={14} className="text-ink/30" />
                </div>
                <div className="flex-1 flex gap-2">
                    <input 
                        value={newItemText}
                        onChange={(e) => setNewItemText(e.target.value)}
                        placeholder="Add Item..."
                        className="bg-transparent border-b border-ink/30 text-sm font-typewriter focus:outline-none flex-1"
                        onKeyDown={(e) => e.key === 'Enter' && addChecklistItem()}
                    />
                    <button onClick={addChecklistItem} className="text-xs uppercase font-bold text-ink hover:text-stamp">ADD</button>
                </div>
            </div>
        </div>
      </div>

      {/* Notepad (Bullet Points) */}
      <div className="border border-ink p-1 bg-paper-dark">
        <div className="bg-paper p-3 border border-ink min-h-[200px]">
            <h3 className="font-script text-2xl text-ink mb-4 rotate-[-2deg]">Notes...</h3>
            
            <div className="space-y-2">
                {notes.map((note, index) => (
                    <div key={note.id} className="flex items-start gap-2 group">
                        <span className="mt-2 w-1.5 h-1.5 bg-ink rounded-full flex-shrink-0"></span>
                        <input 
                            value={note.text}
                            onChange={(e) => handleNoteChange(note.id, e.target.value)}
                            className="bg-transparent border-b border-transparent focus:border-ink/20 w-full font-script text-xl text-ink focus:outline-none"
                            placeholder="..."
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    addNoteLine();
                                }
                                if (e.key === 'Backspace' && note.text === '' && notes.length > 1) {
                                    e.preventDefault();
                                    deleteNoteLine(note.id);
                                }
                            }}
                        />
                        <button 
                            onClick={() => deleteNoteLine(note.id)}
                            className="mt-1 opacity-0 group-hover:opacity-100 text-ink/20 hover:text-stamp transition"
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                ))}
            </div>
            
            <button 
                onClick={addNoteLine}
                className="mt-4 flex items-center gap-1 text-ink/40 text-sm hover:text-ink"
            >
                <Plus size={14} /> Add Line
            </button>
        </div>
      </div>

    </div>
  );
};

export default Lists;