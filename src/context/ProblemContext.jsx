import React, { createContext, useState, useContext, useEffect, useMemo, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';
import { 
  getStoredProblems, 
  saveProblemsToStorage, 
  clearStoredProblems, 
  getStoredGoals, 
  saveGoalsToStorage 
} from '../utils/storage';
import { useAuth } from './AuthContext';
import { 
  fetchUserProfile, 
  fetchUserProblems, 
  saveProblemDoc, 
  deleteProblemDoc, 
  batchDeleteProblems, 
  saveUserGoals, 
  saveUserTargetGoal 
} from '../services/firebaseService';

const ProblemContext = createContext();

export const useProblems = () => useContext(ProblemContext);

export const ProblemProvider = ({ children }) => {
  const [problems, setProblems] = useState(getStoredProblems());
  const [targetGoal, setTargetGoalState] = useState(100);
  const [goals, setGoalsState] = useState(getStoredGoals());
  const { currentUser } = useAuth() || {};
  const [isSyncing, setIsSyncing] = useState(false);

  // Sync from Firestore when user logs in
  useEffect(() => {
    const syncUserCloudData = async () => {
      if (currentUser) {
        setIsSyncing(true);
        try {
          // Fetch target goal and goals from Firestore
          const profile = await fetchUserProfile(currentUser.uid);
          if (profile) {
            if (profile.targetGoal) {
              setTargetGoalState(profile.targetGoal);
            }
            if (profile.goals) {
              setGoalsState(profile.goals);
            }
          }

          // Fetch problems
          const fetchedProblems = await fetchUserProblems(currentUser.uid);
          if (fetchedProblems && fetchedProblems.length > 0) {
            setProblems(fetchedProblems);
            saveProblemsToStorage(fetchedProblems);
          }
        } catch (error) {
          console.error("Error fetching data from Firestore", error);
        } finally {
          setIsSyncing(false);
        }
      }
    };
    
    syncUserCloudData();
  }, [currentUser]);

  // Sync to local storage on change
  useEffect(() => {
    saveProblemsToStorage(problems);
  }, [problems]);

  const showToast = useCallback((message, type = 'success') => {
    const isDark = document.documentElement.classList.contains('dark');
    toast[type](message, {
      style: {
        background: isDark ? '#0f172a' : '#ffffff',
        color: isDark ? '#f8fafc' : '#0f172a',
        border: '1px solid rgba(148, 163, 184, 0.15)'
      }
    });
  }, []);

  const addProblem = useCallback(async (problem) => {
    if (problems.some(p => p.name.toLowerCase() === problem.name.toLowerCase())) {
      showToast('Problem already exists!', 'error');
      return false;
    }
    
    const newProblem = { ...problem, id: uuidv4() };
    
    if (currentUser) {
      newProblem.userId = currentUser.uid;
      try {
        await saveProblemDoc(newProblem);
      } catch (error) {
        console.error("Error saving to Firestore", error);
      }
    }
    
    setProblems(prev => [...prev, newProblem]);
    showToast('Problem added successfully!');
    return true;
  }, [problems, currentUser, showToast]);

  const editProblem = useCallback(async (id, updatedProblem) => {
    if (problems.some(p => p.id !== id && p.name.toLowerCase() === updatedProblem.name.toLowerCase())) {
      showToast('A problem with this name already exists!', 'error');
      return false;
    }

    const newProblem = { ...updatedProblem, id };
    if (currentUser) {
      newProblem.userId = currentUser.uid;
      try {
        await saveProblemDoc(newProblem);
      } catch (error) {
        console.error("Error updating in Firestore", error);
      }
    }

    setProblems(prev => prev.map(p => p.id === id ? newProblem : p));
    showToast('Problem updated successfully!');
    return true;
  }, [problems, currentUser, showToast]);

  const deleteProblem = useCallback(async (id) => {
    if (currentUser) {
      try {
        await deleteProblemDoc(id);
      } catch (error) {
        console.error("Error deleting from Firestore", error);
      }
    }
    setProblems(prev => prev.filter(p => p.id !== id));
    showToast('Problem deleted!');
  }, [currentUser, showToast]);

  const clearAllProblems = useCallback(async () => {
    if (currentUser) {
      try {
        await batchDeleteProblems(problems);
      } catch (error) {
        console.error("Error clearing in Firestore", error);
      }
    }
    setProblems([]);
    clearStoredProblems();
    showToast('All problems cleared!');
  }, [problems, currentUser, showToast]);

  // Derived statistics (calculated and memoized based on problems)
  const stats = useMemo(() => ({
    total: problems.length,
    easy: problems.filter(p => p.difficulty === 'Easy').length,
    medium: problems.filter(p => p.difficulty === 'Medium').length,
    hard: problems.filter(p => p.difficulty === 'Hard').length,
  }), [problems]);

  const updateTargetGoal = useCallback(async (newGoal) => {
    setTargetGoalState(newGoal);
    if (currentUser) {
      try {
        await saveUserTargetGoal(currentUser.uid, newGoal);
        showToast('Goal updated successfully!');
      } catch (error) {
        console.error("Error saving goal to Firestore", error);
        showToast('Failed to save goal.', 'error');
      }
    }
  }, [currentUser, showToast]);

  const updateGoals = useCallback(async (newGoals) => {
    setGoalsState(newGoals);
    saveGoalsToStorage(newGoals);
    if (currentUser) {
      try {
        await saveUserGoals(currentUser.uid, newGoals);
      } catch (error) {
        console.error("Error saving goals to Firestore", error);
      }
    }
    showToast('Goals updated!');
  }, [currentUser, showToast]);

  // Memoize the final provider value to prevent full-app context re-render thrashing
  const providerValue = useMemo(() => ({
    problems,
    addProblem,
    editProblem,
    deleteProblem,
    clearAllProblems,
    stats,
    isSyncing,
    targetGoal,
    updateTargetGoal,
    goals,
    updateGoals,
  }), [
    problems,
    addProblem,
    editProblem,
    deleteProblem,
    clearAllProblems,
    stats,
    isSyncing,
    targetGoal,
    updateTargetGoal,
    goals,
    updateGoals,
  ]);

  return (
    <ProblemContext.Provider value={providerValue}>
      {children}
    </ProblemContext.Provider>
  );
};
