import { useState } from 'react';
import ProjectForm from './components/ProjectForm';
import ResourceForm from './components/ResourceForm';
import FeatureForm from './components/FeatureForm';
import ResourceList from './components/ResourceList';
import FeatureList from './components/FeatureList';
import EstimationView from './components/EstimationView';
import { calculateEstimation } from './utils/estimation';
import type { Project, Resource, Feature, EstimationResult } from './types';
import './App.css';

function App() {
  const [project, setProject] = useState<Project | null>(null);
  const [resources, setResources] = useState<Resource[]>([]);
  const [features, setFeatures] = useState<Feature[]>([]);
  const [results, setResults] = useState<EstimationResult[]>([]);

  const handleSaveProject = (p: Project) => {
    setProject(p);
  };

  const handleSaveResource = (r: Resource) => {
    setResources([...resources, r]);
  };

  const handleSaveFeature = (f: Feature) => {
    setFeatures([...features, f]);
  };

  const handleCalculate = () => {
    if (project) {
      const res = calculateEstimation(project, resources, features);
      setResults(res);
    }
  };

  const loadSampleData = () => {
    // Sample Project
    const sampleProject: Project = {
      id: 'sample-project',
      name: 'Sample Effort Estimation Project',
      startDate: '2026-04-01',
      endDate: '2026-06-01',
      sprintDurationDays: 14,
      totalSprints: 10,
      publicHolidays: ['2026-05-01'],
      region: 'US',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProject(sampleProject);

    // Sample Resources
    const sampleResources: Resource[] = [
      { id: 'res1', projectId: 'sample-project', name: 'Alice QA', role: 'QA', dailyCapacityPD: 8, leaves: [], createdAt: '', updatedAt: '' },
      { id: 'res2', projectId: 'sample-project', name: 'Bob API', role: 'API_DEV', dailyCapacityPD: 8, leaves: [], createdAt: '', updatedAt: '' },
      { id: 'res3', projectId: 'sample-project', name: 'Charlie UI', role: 'UI_DEV', dailyCapacityPD: 8, leaves: [], createdAt: '', updatedAt: '' },
      { id: 'res4', projectId: 'sample-project', name: 'Diana BA', role: 'BA', dailyCapacityPD: 6, leaves: [], createdAt: '', updatedAt: '' },
      { id: 'res5', projectId: 'sample-project', name: 'Eve PM', role: 'PM', dailyCapacityPD: 6, leaves: [], createdAt: '', updatedAt: '' },
    ];
    setResources(sampleResources);

    // Sample Features
    const sampleFeatures: Feature[] = [
      {
        id: 'feat1',
        projectId: 'sample-project',
        featureId: 'LOGIN-001',
        name: 'User Login',
        description: 'Implement user login functionality',
        priority: 'HIGH',
        effort: { QA: 20, API_DEV: 40, UI_DEV: 30, BA: 10, PM: 5 },
        dependencies: [],
        createdAt: '',
        updatedAt: '',
      },
      {
        id: 'feat2',
        projectId: 'sample-project',
        featureId: 'DASH-002',
        name: 'Dashboard',
        description: 'Create user dashboard',
        priority: 'MEDIUM',
        effort: { QA: 150, API_DEV: 200, UI_DEV: 120, BA: 50, PM: 30 },
        dependencies: ['LOGIN-001'],
        createdAt: '',
        updatedAt: '',
      },
      {
        id: 'feat3',
        projectId: 'sample-project',
        featureId: 'REPORT-003',
        name: 'Reports',
        description: 'Generate reports',
        priority: 'LOW',
        effort: { QA: 80, API_DEV: 100, UI_DEV: 90, BA: 40, PM: 20 },
        dependencies: ['DASH-002'],
        createdAt: '',
        updatedAt: '',
      },
    ];
    setFeatures(sampleFeatures);

    // Auto calculate
    setTimeout(() => handleCalculate(), 100);
  };

  return (
    <div className="app">
      <h1>Effort Estimator Demo</h1>
      {!project && (
        <>
          <button onClick={loadSampleData} style={{ padding: '10px 20px', marginBottom: '20px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px' }}>
            Load Sample Data
          </button>
          <ProjectForm onSave={handleSaveProject} />
        </>
      )}
      {project && (
        <>
          <h2>Project: {project.name}</h2>
          <div className="forms-container">
            <ResourceForm projectId={project.id} onSave={handleSaveResource} />
            <ResourceList resources={resources} />
          </div>
          <div className="forms-container">
            <FeatureForm projectId={project.id} onSave={handleSaveFeature} />
            <FeatureList features={features} />
          </div>
          <div style={{ textAlign: 'center', margin: '20px 0' }}>
            <button onClick={handleCalculate} style={{ padding: '15px 30px', fontSize: '18px', backgroundColor: '#28a745' }}>
              Calculate Estimation
            </button>
          </div>
          <EstimationView results={results} />
        </>
      )}
    </div>
  );
}

export default App;
