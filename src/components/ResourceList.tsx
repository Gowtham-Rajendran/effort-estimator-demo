import React from 'react';
import type { Resource } from '../types';

interface ResourceListProps {
  resources: Resource[];
}

const ResourceList: React.FC<ResourceListProps> = ({ resources }) => {
  return (
    <div style={{ flex: 1 }}>
      <h3>Resources</h3>
      {resources.length === 0 ? (
        <p>No resources added yet.</p>
      ) : (
        <ul>
          {resources.map(resource => (
            <li key={resource.id}>
              <strong>{resource.name}</strong> - {resource.role} <br />
              Daily Capacity: {resource.dailyCapacityPD} PD
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ResourceList;