import React, { useState } from 'react';
import type { Resource, Role, LeaveRecord } from '../types';

interface ResourceFormProps {
  projectId: string;
  onSave: (resource: Resource) => void;
}

const ResourceForm: React.FC<ResourceFormProps> = ({ projectId, onSave }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('QA');
  const [dailyCapacityPD, setDailyCapacityPD] = useState(8);
  const [leaves, setLeaves] = useState<LeaveRecord[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resource: Resource = {
      id: Date.now().toString(),
      projectId,
      name,
      role,
      dailyCapacityPD,
      leaves,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    onSave(resource);
  };

  const addLeave = () => {
    setLeaves([...leaves, { from: '', to: '', reason: '' }]);
  };

  const updateLeave = (index: number, field: keyof LeaveRecord, value: string) => {
    const newLeaves = [...leaves];
    newLeaves[index][field] = value;
    setLeaves(newLeaves);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Resource</h2>
      <label>
        Name: <input value={name} onChange={e => setName(e.target.value)} required />
      </label>
      <label>
        Role: 
        <select value={role} onChange={e => setRole(e.target.value as Role)}>
          <option value="QA">QA</option>
          <option value="API_DEV">API_DEV</option>
          <option value="UI_DEV">UI_DEV</option>
          <option value="BA">BA</option>
          <option value="PM">PM</option>
        </select>
      </label>
      <label>
        Daily Capacity (PD): <input type="number" value={dailyCapacityPD} onChange={e => setDailyCapacityPD(Number(e.target.value))} />
      </label>
      <h3>Leaves</h3>
      {leaves.map((leave, index) => (
        <div key={index}>
          <input type="date" value={leave.from} onChange={e => updateLeave(index, 'from', e.target.value)} placeholder="From" />
          <input type="date" value={leave.to} onChange={e => updateLeave(index, 'to', e.target.value)} placeholder="To" />
          <input value={leave.reason} onChange={e => updateLeave(index, 'reason', e.target.value)} placeholder="Reason" />
        </div>
      ))}
      <button type="button" onClick={addLeave}>Add Leave</button>
      <button type="submit">Save Resource</button>
    </form>
  );
};

export default ResourceForm;