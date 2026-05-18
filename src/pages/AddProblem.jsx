import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProblems } from '../context/ProblemContext';
import { Save, X, Code } from 'lucide-react';
import Card, { CardContent } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';

const AddProblem = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { problems, addProblem, editProblem } = useProblems();
  
  const isEditMode = Boolean(id);
  
  const [formData, setFormData] = useState({
    name: '',
    difficulty: 'Easy',
    topic: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEditMode) {
      const problemToEdit = problems.find(p => p.id === id);
      if (problemToEdit) {
        setFormData({
          name: problemToEdit.name,
          difficulty: problemToEdit.difficulty,
          topic: problemToEdit.topic,
          date: problemToEdit.date,
        });
      } else {
        navigate('/'); // Redirect if invalid ID
      }
    }
  }, [id, problems, isEditMode, navigate]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Problem name is required';
    if (!formData.topic.trim()) newErrors.topic = 'Topic is required';
    if (!formData.date) newErrors.date = 'Date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    let success = false;
    if (isEditMode) {
      success = await editProblem(id, formData);
    } else {
      success = await addProblem(formData);
    }
    
    if (success) {
      navigate('/');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const isFormValid = formData.name.trim() && formData.topic.trim() && formData.date;

  return (
    <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2 text-center md:text-left">
        <h2 className="text-4xl font-bold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          {isEditMode ? 'Edit Problem' : 'Add New Problem'}
        </h2>
        <p className="text-slate-400 text-lg">
          {isEditMode ? 'Update your solved problem details.' : 'Log a new LeetCode problem you\'ve solved to track your progress.'}
        </p>
      </div>

      <Card hoverGlow className="shadow-2xl">
        <CardContent className="sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <Input
              label="Problem Name"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Two Sum"
              error={errors.name}
              icon={Code}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <Select
                label="Difficulty"
                id="difficulty"
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
              >
                <option value="Easy">🟢 Easy</option>
                <option value="Medium">🟡 Medium</option>
                <option value="Hard">🔴 Hard</option>
              </Select>

              <Input
                label="Date Solved"
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                error={errors.date}
              />
            </div>

            <Input
              label="Topics / Tags"
              id="topic"
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              placeholder="e.g. Arrays, Hash Table, Dynamic Programming"
              error={errors.topic}
            />

            <div className="pt-8 mt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-end gap-4">
              <Button
                type="button"
                variant="ghost"
                icon={X}
                onClick={() => navigate('/')}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={!isFormValid}
                icon={Save}
                className="w-full sm:w-auto"
              >
                {isEditMode ? 'Update Problem' : 'Save Problem'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddProblem;
