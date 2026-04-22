import { useState, useMemo } from 'react';
import { Plus, CheckCircle2, Circle, ListTodo, Flag, Star } from 'lucide-react';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import Badge from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import TodoItem from '@/components/todo/TodoItem';
import type { Todo, Priority, Filter } from '@/types';

export default function TodoPage() {  
  const [todos, setTodos] = useState<Todo[]>([{
    id: '1', text: 'Buy groceries', completed: false, priority: 'medium', createdAt: Date.now() - 3000
  }, { id: '2', text: 'Read a book', completed: true, priority: 'low', createdAt: Date.now() - 2000 }, { id: '3', text: 'Exercise for 30 minutes', completed: false, priority: 'high', createdAt: Date.now() - 1000 }]);
  const [newText, setNewText] = useState('');
  const [newPriority, setNewPriority] = useState<Priority>('medium');
  const [filter, setFilter] = useState<Filter>('all');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');

  const addTodo = () => {  
    const trimmed = newText.trim();
    if (!trimmed) return;
    setTodos(prev => [...prev, { id: crypto.randomUUID(), text: trimmed, completed: false, priority: newPriority, createdAt: Date.now() }]);
    setNewText('');
  };

  const toggleTodo = (id: string) => setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTodo = (id: string) => setTodos(prev => prev.filter(t => t.id !== id));
  const updateTodo = (id: string, text: string) => setTodos(prev => prev.map(t => t.id === id ? { ...t, text } : t));
  const clearCompleted = () => setTodos(prev => prev.filter(t => !t.completed));

  const filtered = useMemo(() => todos.filter(t => {  
    const matchFilter = filter === 'all' || (filter === 'active' && !t.completed) || (filter === 'completed' && t.completed);
    const matchPriority = priorityFilter === 'all' || t.priority === priorityFilter;
    return matchFilter && matchPriority;
  }).sort((a, b) => {  
    const order:Record<Priority, number> = { high: 0, medium: 1, low: 2 };
    return order[a.priority] - order[b.priority] || b.createdAt - a.createdAt;
  }), [todos, filter, priorityFilter]);

  const stats = useMemo(() => ({  
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  }), [todos]);

  return <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-10 px-4">  
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-blue-600 p-2.5 rounded-xl"><ListTodo className="h-7 w-7 text-white" /></div>
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Tasks</h1>
          <p className="text-slate-500 text-sm">{stats.active} remaining · {stats.completed} completed</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[{ label: 'Total', value: stats.total, icon: <Star className="h-4 w-4" />, color: 'text-blue-600 bg-blue-50' }, { label: 'Active', value: stats.active, icon: <Circle className="h-4 w-4" />, color: 'text-amber-600 bg-amber-50' }, { label: 'Done', value: stats.completed, icon: <CheckCircle2 className="h-4 w-4" />, color: 'text-emerald-600 bg-emerald-50' }].map(s => <div key={s.label} className="bg-white rounded-xl p-4 shadow-xs border border-slate-100">
          <div className={`flex items-center gap-1.5 text-xs font-semibold mb-1 ${s.color.split(' text-')[1] ? '' : ''} ${s.color}`}>{s.icon}{s.label}</div>
          <p className="text-2xl font-bold text-slate-800">{s.value}</p>
        </div>)}
      </div>

      {/* Add Todo */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-100 p-5 mb-5">
        <h2 className="text-sm font-semibold text-slate-600 mb-3 uppercase tracking-wide">Add New Task</h2>
        <div className="flex gap-2">
          <Input
            placeholder="What needs to be done?"
            value={newText}
            onChange={e => setNewText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTodo()}
            className="flex-1"
          />
          <Select value={newPriority} onValueChange={v => setNewPriority(v as Priority)}>
            <SelectTrigger className="w-32">
              <Flag className="h-3.5 w-3.5 mr-1 opacity-60" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={addTodo} size="icon"><Plus className="h-4 w-4" /></Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-4">
        <div className="flex gap-1 bg-white rounded-lg border border-slate-100 p-1 shadow-xs">
          {(['all', 'active', 'completed'] as Filter[]).map(f => <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1 rounded-md text-sm font-medium transition-colors capitalize ${filter === f ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-800'}`}>{f}</button>)}
        </div>
        <div className="flex gap-1 bg-white rounded-lg border border-slate-100 p-1 shadow-xs">
          {(['all', 'high', 'medium', 'low'] as (Priority|'all')[]).map(p => <button key={p} onClick={() => setPriorityFilter(p)} className={`px-3 py-1 rounded-md text-sm font-medium transition-colors capitalize ${priorityFilter === p ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-800'}`}>{p}</button>)}
        </div>
        {stats.completed > 0 && <Button variant="ghost" size="sm" onClick={clearCompleted} className="ml-auto text-slate-500">Clear completed</Button>}
      </div>

      {/* Todo List */}
      <div className="space-y-2">
        {filtered.length === 0 ? <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-xs">
          <CheckCircle2 className="h-12 w-12 text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No tasks found</p>
          <p className="text-slate-300 text-sm mt-1">{filter === 'completed' ? 'Complete some tasks first' : 'Add a new task above'}</p>
        </div> : filtered.map(todo => <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} onUpdate={updateTodo} />)}
      </div>
    </div>
  </div>;
}
