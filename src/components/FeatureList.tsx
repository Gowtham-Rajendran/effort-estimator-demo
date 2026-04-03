import React from 'react';
import type { Feature } from '../types';

interface FeatureListProps {
  features: Feature[];
}

const FeatureList: React.FC<FeatureListProps> = ({ features }) => {
  return (
    <div style={{ flex: 1 }}>
      <h3>Features</h3>
      {features.length === 0 ? (
        <p>No features added yet.</p>
      ) : (
        <ul>
          {features.map(feature => (
            <li key={feature.id}>
              <strong>{feature.name}</strong> ({feature.featureId}) - Priority: {feature.priority} <br />
              Effort: {Object.entries(feature.effort).map(([role, effort]) => `${role}: ${effort}`).join(', ')}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FeatureList;