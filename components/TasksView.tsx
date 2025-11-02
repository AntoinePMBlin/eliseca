
import React, { useState, useMemo } from 'react';
import { Task, TaskImportance, TaskStatus } from '../types';

interface TasksViewProps {
  tasks: Task[];
  onNavigateToPatent: (familyId: string, patentId: string) => void;
  onUpdateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
}

const importanceOrder: Record<TaskImportance, number> = { 'Haute': 1, 'Moyenne': 2, 'Basse': 3 };

const getImportanceClasses = (importance: TaskImportance) => {
  switch (importance) {
    case 'Haute': return 'bg-red-100 text-red-800';
    case 'Moyenne': return 'bg-yellow-100 text-yellow-800';
    case 'Basse': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const TasksView: React.FC<TasksViewProps> = ({ tasks, onNavigateToPatent, onUpdateTaskStatus }) => {
  const [sortBy, setSortBy] = useState<'dueDate' | 'importance'>('dueDate');

  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      if (sortBy === 'importance') {
        return importanceOrder[a.importance] - importanceOrder[b.importance];
      }
      // Default to dueDate
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    });
  }, [tasks, sortBy]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-normal text-gray-900 dark:text-white">Tâches</h1>
      
      <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
        <span className="font-medium text-gray-700 dark:text-gray-300">Trier par:</span>
        <div className="flex flex-wrap gap-2">
            <button onClick={() => setSortBy('dueDate')} className={`px-3 py-1 text-sm border transition-all duration-200 ${sortBy === 'dueDate' ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
                Date d'échéance
            </button>
            <button onClick={() => setSortBy('importance')} className={`px-3 py-1 text-sm border transition-all duration-200 ${sortBy === 'importance' ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
                Importance
            </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white dark:bg-gray-900">
            <tr>
              <th className="p-4 text-sm font-medium uppercase tracking-wider border-b border-gray-300 dark:border-gray-700">Importance</th>
              <th className="p-4 text-sm font-medium uppercase tracking-wider border-b border-gray-300 dark:border-gray-700">Tâche</th>
              <th className="p-4 text-sm font-medium uppercase tracking-wider border-b border-gray-300 dark:border-gray-700">Brevet Associé</th>
              <th className="p-4 text-sm font-medium uppercase tracking-wider border-b border-gray-300 dark:border-gray-700">Échéance</th>
              <th className="p-4 text-sm font-medium uppercase tracking-wider border-b border-gray-300 dark:border-gray-700">Statut</th>
            </tr>
          </thead>
          <tbody>
            {sortedTasks.map(task => (
              <tr 
                key={task.id} 
                className="border-b border-gray-200 dark:border-gray-800 last:border-b-0 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors group"
              >
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getImportanceClasses(task.importance)}`}>
                    {task.importance}
                  </span>
                </td>
                <td 
                    className="p-4 font-medium cursor-pointer" 
                    onClick={() => onNavigateToPatent(task.familyId, task.patentId)}
                >
                    {task.description}
                </td>
                <td 
                    className="p-4 text-gray-600 dark:text-gray-400 cursor-pointer"
                    onClick={() => onNavigateToPatent(task.familyId, task.patentId)}
                >
                    <div className="text-sm">{task.patentTitle}</div>
                    <div className="text-xs text-gray-500">{task.familyName}</div>
                </td>
                <td className="p-4 text-gray-600 dark:text-gray-400">{new Date(task.dueDate).toLocaleDateString()}</td>
                <td className="p-4">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onUpdateTaskStatus(task.id, task.status === 'À faire' ? 'Terminé' : 'À faire');
                    }}
                    className={`px-3 py-1 text-sm font-medium border rounded-md transition-colors ${
                      task.status === 'À faire'
                        ? 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
                        : 'bg-green-600 dark:bg-green-700 text-white border-green-600 dark:border-green-700'
                    }`}
                  >
                    {task.status}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {tasks.length === 0 && <p className="p-4 text-center text-gray-500 dark:text-gray-400">Aucune tâche à afficher.</p>}
      </div>
    </div>
  );
};

export default TasksView;