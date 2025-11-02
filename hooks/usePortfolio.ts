
import { useState, useCallback } from 'react';
import { PatentFamily, Patent, Task, TaskImportance } from '../types';
import { MOCK_FAMILIES } from '../constants';

const MOCK_TASKS: Task[] = [
    { id: 'task-1', patentId: 'pat-002', familyId: 'fam-001', patentTitle: 'System for Entanglement-Based Cryptography', familyName: 'Quantum Communication Encryption', description: 'Réponse à une notification officielle', dueDate: '2024-09-30', importance: 'Haute', status: 'À faire' },
    { id: 'task-2', patentId: 'pat-010', familyId: 'fam-004', patentTitle: 'Fast-Charging Silicon Anode for Electric Vehicles', familyName: 'Advanced Battery Technology', description: 'Paiement d\'une annuité', dueDate: '2024-10-15', importance: 'Moyenne', status: 'À faire' },
    { id: 'task-3', patentId: 'pat-015', familyId: 'fam-006', patentTitle: 'Robotic System for Harvesting Leafy Greens', familyName: 'Vertical Farming Automation', description: 'Dépôt d\'une traduction', dueDate: '2024-09-25', importance: 'Basse', status: 'Terminé' },
];

export const usePortfolio = () => {
  const [families, setFamilies] = useState<PatentFamily[]>(MOCK_FAMILIES);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);

  const updateFamilyName = useCallback((familyId: string, newName: string) => {
    setFamilies(currentFamilies =>
      currentFamilies.map(family =>
        family.id === familyId ? { ...family, name: newName } : family
      )
    );
  }, []);

  const updatePatentDetails = useCallback((familyId: string, patentId: string, updatedDetails: Partial<Patent>) => {
    setFamilies(currentFamilies =>
      currentFamilies.map(family =>
        family.id === familyId
          ? {
              ...family,
              patents: family.patents.map(patent =>
                patent.id === patentId ? { ...patent, ...updatedDetails } : patent
              ),
            }
          : family
      )
    );
  }, []);
  
  const addTask = useCallback((taskData: Omit<Task, 'id' | 'status'>) => {
      const newTask: Task = {
          ...taskData,
          id: `task-${Date.now()}`,
          status: 'À faire',
      };
      setTasks(currentTasks => [...currentTasks, newTask]);
  }, []);

  const updateTaskStatus = useCallback((taskId: string, newStatus: Task['status']) => {
      setTasks(currentTasks => 
          currentTasks.map(task => 
              task.id === taskId ? { ...task, status: newStatus } : task
          )
      );
  }, []);

  return { families, tasks, addTask, updateTaskStatus, updateFamilyName, updatePatentDetails };
};