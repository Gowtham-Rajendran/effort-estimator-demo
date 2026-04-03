import React from 'react';
import type { EstimationResult, Role } from '../types';

interface EstimationViewProps {
  results: EstimationResult[];
}

const EstimationView: React.FC<EstimationViewProps> = ({ results }) => {
  if (results.length === 0) {
    return <p>No estimation results yet. Add features and calculate.</p>;
  }

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>Estimation Results</h2>
      {results.map(result => (
        <div key={result.featureId} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', marginBottom: '20px', backgroundColor: 'white' }}>
          <h3>Feature: {result.featureId}</h3>
          <p><strong>Status:</strong> {result.status}</p>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <p><strong>Dev Completion:</strong> {result.devCompletionDate}</p>
              <p><strong>QA Completion:</strong> {result.qaCompletionDate}</p>
            </div>
            <div>
              <p><strong>Demo:</strong> {result.demoDate}</p>
              <p><strong>Handover:</strong> {result.handoverDate}</p>
            </div>
          </div>
          <h4>Sprint Allocations</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ border: '1px solid #ddd', padding: '8px' }}>Role</th>
                <th style={{ border: '1px solid #ddd', padding: '8px' }}>Sprints</th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(result.sprintAllocations).map(role => (
                <tr key={role}>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{role}</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px' }}>{result.sprintAllocations[role as Role].join(', ') || 'None'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h4>Utilization by Role</h4>
          <ul style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
            {Object.keys(result.utilizationByRole).map(role => (
              <li key={role} style={{ backgroundColor: '#f8f9fa', padding: '10px', borderRadius: '4px' }}>
                <strong>{role}:</strong> {result.utilizationByRole[role as Role].toFixed(2)}%
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default EstimationView;