import { useState } from 'react';
import { CheckCircle2, Circle, X, Edit3, Check, Flag } from 'lucide-react';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import Badge from '@/components/ui/badge';
import type { Todo, Priority } from '@/types';

interface TodoItemProps {  
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
}

const priorityConfig: Record<Priority, { label: string; badgeVariant: 'default' | 'secondary' | 'destructive' | 'outline'; dot: string }> = {  
  high: { label: 'High', badgeVariant: 'destructive', dot: 'bg-red-500' },
  medium: { label: 'Medium', badgeVariant: 'default', dot: 'bg-amber-500' },
  low: { label: 'Low', badgeVariant: 'secondary', dot: 'bg-slate-400' },
};

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }:TodoItemProps) {  
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const config = priorityConfig[todo.priority];

  const saveEdit = () => {  
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) onUpdate(todo.id, trimmed);
    else setEditText(todo.text);
    setEditing(false);
  };

  return <div className={`bg-white rounded-xl border shadow-xs transition-all duration-200 hover:shadow-md ${todo.completed ? 'opacity-70' : ''}`}>
    <div className="flex items-center gap-3 p-4">
      <button onClick={() => onToggle(todo.id)} className="shrink-0 text-slate-400 hover:text-blue-600 transition-colors">
        {todo.completed ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> : <Circle className="h-5 w-5" />}
      </button>

      <div className="flex-1 min-w-0">
        {editing ? <div className="flex gap-2">
          <Input value={editText} onChange={e => setEditText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Error') setEditing(false); }} autoFocus className="h-7 py-0 text-sm" />
          <Button size="icon" className="h-7 w-7" onClick={saveEdit}><Check className="h-3.5 w-3.5" /></Button>
          <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => { setEditText(todo.text); setEditing(false); }}><X className="h-3.5 w-3.5" /></Button>
        </div> : <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-sm font-medium text-slate-800 truncate ${todo.completed ? 'line-through text-slate-400' : ''}`}>{todo.text}</span>
          <div className="flex items-center gap-1">
            <span className={`inline-block h-1.5 w-1.5 rounded-full ${config.dot}`} />
            <Badge variant={config.badgeVariant} className="text-xs py-0">{config.label}</Badge>
          </div>
        </div>}
      </div>

      {!editing && <div className="flex items-center gap-1 shrink-0">
        <Button size="icon" variant="ghost" className="h-7 w-7 text-slate-400 hover:text-blue-600" onClick={() => setEditing(true)}><Edit3 className="h-3.5 w-3.5" /></Button>
        <Button size="icon" variant="ghost" className="h-7 w-7 text-slate-400 hover:text-red-600" onClick={() => onDelete(todo.id)}><X className="h-3.5 w-3.5" /></Button>
      </div>}
    </div>
  </div>;
}
