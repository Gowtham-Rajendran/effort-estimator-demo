import React, { useState } from 'react';
import type { Feature, Role, Priority } from '../types';

interface FeatureFormProps {
  projectId: string;
  onSave: (feature: Feature) => void;
}

const FeatureForm: React.FC<FeatureFormProps> = ({ projectId, onSave }) => {
  const [featureId, setFeatureId] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('MEDIUM');
  const [effort, setEffort] = useState<Record<Role, number>>({
    QA: 0,
    API_DEV: 0,
    UI_DEV: 0,
    BA: 0,
    PM: 0,
  });
  const [dependencies, setDependencies] = useState<string[]>([]);
  const [sprintOverride, setSprintOverride] = useState<number | undefined>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const feature: Feature = {
      id: Date.now().toString(),
      projectId,
      featureId,
      name,
      description,
      priority,
      effort,
      dependencies,
      sprintOverride,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    onSave(feature);
  };

  const updateEffort = (role: Role, value: number) => {
    setEffort({ ...effort, [role]: value });
  };

  const addDependency = () => {
    setDependencies([...dependencies, '']);
  };

  const updateDependency = (index: number, value: string) => {
    const newDeps = [...dependencies];
    newDeps[index] = value;
    setDependencies(newDeps);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Feature</h2>
      <label>
        Feature ID: <input value={featureId} onChange={e => setFeatureId(e.target.value)} required />
      </label>
      <label>
        Name: <input value={name} onChange={e => setName(e.target.value)} required />
      </label>
      <label>
        Description: <textarea value={description} onChange={e => setDescription(e.target.value)} />
      </label>
      <label>
        Priority: 
        <select value={priority} onChange={e => setPriority(e.target.value as Priority)}>
          <option value="HIGH">HIGH</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="LOW">LOW</option>
        </select>
      </label>
      <h3>Effort by Role</h3>
      {Object.keys(effort).map(role => (
        <label key={role}>
          {role}: <input type="number" value={effort[role as Role]} onChange={e => updateEffort(role as Role, Number(e.target.value))} />
        </label>
      ))}
      <h3>Dependencies</h3>
      {dependencies.map((dep, index) => (
        <input key={index} value={dep} onChange={e => updateDependency(index, e.target.value)} placeholder="Feature ID" />
      ))}
      <button type="button" onClick={addDependency}>Add Dependency</button>
      <label>
        Sprint Override: <input type="number" value={sprintOverride || ''} onChange={e => setSprintOverride(e.target.value ? Number(e.target.value) : undefined)} />
      </label>
      <button type="submit">Save Feature</button>
    </form>
  );
};

export default FeatureForm;