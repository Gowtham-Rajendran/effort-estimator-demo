import type { Project, Resource, Feature, EstimationResult, Role, SprintCapacity } from '../types';

export function calculateEstimation(project: Project, resources: Resource[], features: Feature[]): EstimationResult[] {
  // Simple demo calculation
  const results: EstimationResult[] = [];

  // Group resources by role
  const resourcesByRole: Record<Role, Resource[]> = {
    QA: [],
    API_DEV: [],
    UI_DEV: [],
    BA: [],
    PM: [],
  };

  resources.forEach(res => {
    resourcesByRole[res.role].push(res);
  });

  // Calculate sprint capacities (simplified, ignoring leaves and holidays)
  const sprintCapacities: SprintCapacity[] = [];
  for (let i = 0; i < project.totalSprints; i++) {
    const startDate = new Date(project.startDate);
    startDate.setDate(startDate.getDate() + i * project.sprintDurationDays);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + project.sprintDurationDays - 1);

    const byRole: Record<Role, { available: number; allocated: number; utilization: number }> = {
      QA: { available: 0, allocated: 0, utilization: 0 },
      API_DEV: { available: 0, allocated: 0, utilization: 0 },
      UI_DEV: { available: 0, allocated: 0, utilization: 0 },
      BA: { available: 0, allocated: 0, utilization: 0 },
      PM: { available: 0, allocated: 0, utilization: 0 },
    };
    Object.keys(resourcesByRole).forEach(role => {
      const roleRes = resourcesByRole[role as Role];
      const available = roleRes.reduce((sum, res) => sum + res.dailyCapacityPD * project.sprintDurationDays, 0);
      byRole[role as Role] = { available, allocated: 0, utilization: 0 };
    });
    sprintCapacities.push({
      sprintNumber: i + 1,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      byRole,
    });
  }

  // Allocate features with sequential phases: Dev first, then QA
  features.forEach(feature => {
    const sprintAllocations: Record<Role, number[]> = {
      QA: [],
      API_DEV: [],
      UI_DEV: [],
      BA: [],
      PM: [],
    };

    // Allocate dev efforts (API_DEV and UI_DEV)
    ['API_DEV', 'UI_DEV'].forEach(role => {
      let remainingEffort = feature.effort[role as Role];
      if (remainingEffort > 0) {
        for (const sprint of sprintCapacities) {
          const cap = sprint.byRole[role as Role];
          const available = cap.available - cap.allocated;
          if (available > 0) {
            const allocate = Math.min(remainingEffort, available);
            cap.allocated += allocate;
            cap.utilization = (cap.allocated / cap.available) * 100;
            sprintAllocations[role as Role].push(sprint.sprintNumber);
            remainingEffort -= allocate;
            if (remainingEffort <= 0) break;
          }
        }
      }
    });

    // Find max dev sprint
    const devSprints = [...sprintAllocations.API_DEV, ...sprintAllocations.UI_DEV];
    const maxDevSprint = devSprints.length > 0 ? Math.max(...devSprints) : 0;

    // Allocate QA after dev
    let remainingQAEffort = feature.effort.QA;
    if (remainingQAEffort > 0) {
      for (const sprint of sprintCapacities) {
        if (sprint.sprintNumber > maxDevSprint) {
          const cap = sprint.byRole.QA;
          const available = cap.available - cap.allocated;
          if (available > 0) {
            const allocate = Math.min(remainingQAEffort, available);
            cap.allocated += allocate;
            cap.utilization = (cap.allocated / cap.available) * 100;
            sprintAllocations.QA.push(sprint.sprintNumber);
            remainingQAEffort -= allocate;
            if (remainingQAEffort <= 0) break;
          }
        }
      }
    }

    // Allocate BA and PM (assuming parallel or after, but for simplicity, parallel)
    ['BA', 'PM'].forEach(role => {
      let remainingEffort = feature.effort[role as Role];
      if (remainingEffort > 0) {
        for (const sprint of sprintCapacities) {
          const cap = sprint.byRole[role as Role];
          const available = cap.available - cap.allocated;
          if (available > 0) {
            const allocate = Math.min(remainingEffort, available);
            cap.allocated += allocate;
            cap.utilization = (cap.allocated / cap.available) * 100;
            sprintAllocations[role as Role].push(sprint.sprintNumber);
            remainingEffort -= allocate;
            if (remainingEffort <= 0) break;
          }
        }
      }
    });

    const utilizationByRole: Record<Role, number> = {
      QA: 0,
      API_DEV: 0,
      UI_DEV: 0,
      BA: 0,
      PM: 0,
    };
    Object.keys(resourcesByRole).forEach(role => {
      const totalAvailable = sprintCapacities.reduce((sum, s) => sum + s.byRole[role as Role].available, 0);
      const totalAllocated = sprintCapacities.reduce((sum, s) => sum + s.byRole[role as Role].allocated, 0);
      utilizationByRole[role as Role] = totalAvailable > 0 ? (totalAllocated / totalAvailable) * 100 : 0;
    });

    const allocatedSprints = Object.values(sprintAllocations).flat();
    const maxSprint = allocatedSprints.length > 0 ? Math.max(...allocatedSprints) : 1;
    const completionDate = new Date(project.startDate);
    completionDate.setDate(completionDate.getDate() + maxSprint * project.sprintDurationDays);
    const completionDateStr = completionDate.toISOString().split('T')[0];

    // Dev completion: max of API_DEV and UI_DEV sprints
    const devCompletionDate = new Date(project.startDate);
    devCompletionDate.setDate(devCompletionDate.getDate() + maxDevSprint * project.sprintDurationDays);
    const devCompletionDateStr = devCompletionDate.toISOString().split('T')[0];

    // QA completion: max of QA sprints
    const qaSprints = sprintAllocations.QA;
    const maxQASprint = qaSprints.length > 0 ? Math.max(...qaSprints) : maxDevSprint;
    const qaCompletionDate = new Date(project.startDate);
    qaCompletionDate.setDate(qaCompletionDate.getDate() + maxQASprint * project.sprintDurationDays);
    const qaCompletionDateStr = qaCompletionDate.toISOString().split('T')[0];

    results.push({
      featureId: feature.id,
      sprintAllocations,
      devCompletionDate: devCompletionDateStr,
      qaCompletionDate: qaCompletionDateStr,
      demoDate: qaCompletionDateStr,
      handoverDate: completionDateStr,
      utilizationByRole,
      status: 'scheduled',
    });
  });

  return results;
}