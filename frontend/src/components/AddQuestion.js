import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function AddQuestion() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('DSA');
  const [difficulty, setDifficulty] = useState('Medium');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/questions', { title, description, category, difficulty });
      toast.success('Question added');
      nav('/');
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.msg || 'Add failed');
    }
  };

  return (
    <div className="card">
      <h3>Add Question</h3>
      <form className="form" onSubmit={submit}>
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} rows={8} />
        <input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
        <select value={difficulty} onChange={e=>setDifficulty(e.target.value)}>
          <option>Easy</option><option>Medium</option><option>Hard</option>
        </select>
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
