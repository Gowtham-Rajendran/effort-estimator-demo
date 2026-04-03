import React, { useState } from 'react';
import type { Project, Region } from '../types';

interface ProjectFormProps {
  onSave: (project: Project) => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onSave }) => {
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sprintDurationDays, setSprintDurationDays] = useState(14);
  const [totalSprints, setTotalSprints] = useState(10);
  const [publicHolidays, setPublicHolidays] = useState('');
  const [region, setRegion] = useState<Region>('IN');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const project: Project = {
      id: Date.now().toString(),
      name,
      startDate,
      endDate,
      sprintDurationDays,
      totalSprints,
      publicHolidays: publicHolidays.split(',').map(s => s.trim()),
      region,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    onSave(project);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Project</h2>
      <label>
        Name: <input value={name} onChange={e => setName(e.target.value)} required />
      </label>
      <label>
        Start Date: <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required />
      </label>
      <label>
        End Date: <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required />
      </label>
      <label>
        Sprint Duration (days): <input type="number" value={sprintDurationDays} onChange={e => setSprintDurationDays(Number(e.target.value))} />
      </label>
      <label>
        Total Sprints: <input type="number" value={totalSprints} onChange={e => setTotalSprints(Number(e.target.value))} />
      </label>
      <label>
        Public Holidays (comma separated): <input value={publicHolidays} onChange={e => setPublicHolidays(e.target.value)} />
      </label>
      <label>
        Region: 
        <select value={region} onChange={e => setRegion(e.target.value as Region)}>
          <option value="IN">IN</option>
          <option value="US">US</option>
          <option value="UK">UK</option>
          <option value="custom">Custom</option>
        </select>
      </label>
      <button type="submit">Save Project</button>
    </form>
  );
};

export default ProjectForm;