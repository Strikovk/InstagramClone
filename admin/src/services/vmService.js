/**
 * Virtual Machine Service
 * Provides mock data and API integration for VM management
 * In production, this would connect to a real backend API
 */

// Mock VM data
const mockVMs = [
  {
    id: 'vm-001',
    name: 'web-server-01',
    status: 'running',
    cpuUsage: 45,
    memoryUsage: 62,
    diskUsage: 38,
    uptime: '45 days 12h',
    createdAt: '2023-01-15',
    region: 'us-east-1',
  },
  {
    id: 'vm-002',
    name: 'database-primary',
    status: 'running',
    cpuUsage: 78,
    memoryUsage: 85,
    diskUsage: 72,
    uptime: '120 days 5h',
    createdAt: '2022-08-10',
    region: 'us-east-1',
  },
  {
    id: 'vm-003',
    name: 'cache-server',
    status: 'running',
    cpuUsage: 22,
    memoryUsage: 41,
    diskUsage: 15,
    uptime: '30 days 8h',
    createdAt: '2023-11-10',
    region: 'us-west-2',
  },
  {
    id: 'vm-004',
    name: 'backup-storage',
    status: 'paused',
    cpuUsage: 0,
    memoryUsage: 5,
    diskUsage: 95,
    uptime: '0 days 0h',
    createdAt: '2023-06-20',
    region: 'us-west-2',
  },
  {
    id: 'vm-005',
    name: 'dev-environment',
    status: 'stopped',
    cpuUsage: 0,
    memoryUsage: 0,
    diskUsage: 28,
    uptime: '0 days 0h',
    createdAt: '2023-09-05',
    region: 'eu-west-1',
  },
  {
    id: 'vm-006',
    name: 'api-gateway',
    status: 'running',
    cpuUsage: 35,
    memoryUsage: 48,
    diskUsage: 42,
    uptime: '60 days 3h',
    createdAt: '2023-10-01',
    region: 'us-east-1',
  },
  {
    id: 'vm-007',
    name: 'monitoring-agent',
    status: 'running',
    cpuUsage: 12,
    memoryUsage: 18,
    diskUsage: 8,
    uptime: '90 days 15h',
    createdAt: '2023-09-10',
    region: 'us-east-1',
  },
  {
    id: 'vm-008',
    name: 'load-balancer',
    status: 'running',
    cpuUsage: 55,
    memoryUsage: 65,
    diskUsage: 22,
    uptime: '75 days 2h',
    createdAt: '2023-08-26',
    region: 'us-west-2',
  },
];

/**
 * Fetch all virtual machines
 * @returns {Promise<Array>} Array of VM objects
 */
export const getVirtualMachines = async () => {
  return new Promise((resolve) => {
    // Simulate API delay
    setTimeout(() => {
      // Add some randomness to resource usage to simulate real-time changes
      const vmsWithUpdatedResources = mockVMs.map((vm) => ({
        ...vm,
        cpuUsage: vm.status === 'running' ? Math.max(0, vm.cpuUsage + (Math.random() - 0.5) * 10) : 0,
        memoryUsage: vm.status === 'running' ? Math.max(0, vm.memoryUsage + (Math.random() - 0.5) * 5) : 0,
      }));
      resolve(vmsWithUpdatedResources);
    }, 500);
  });
};

/**
 * Fetch a single virtual machine by ID
 * @param {string} vmId - The VM ID
 * @returns {Promise<Object>} VM object
 */
export const getVirtualMachineById = async (vmId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const vm = mockVMs.find((v) => v.id === vmId);
      if (vm) {
        resolve(vm);
      } else {
        reject(new Error(`VM with ID ${vmId} not found`));
      }
    }, 300);
  });
};

/**
 * Get VM statistics
 * @returns {Promise<Object>} Statistics object
 */
export const getVMStatistics = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const stats = {
        total: mockVMs.length,
        running: mockVMs.filter((vm) => vm.status === 'running').length,
        stopped: mockVMs.filter((vm) => vm.status === 'stopped').length,
        paused: mockVMs.filter((vm) => vm.status === 'paused').length,
        avgCpuUsage: Math.round(
          mockVMs.reduce((sum, vm) => sum + vm.cpuUsage, 0) / mockVMs.length
        ),
        avgMemoryUsage: Math.round(
          mockVMs.reduce((sum, vm) => sum + vm.memoryUsage, 0) / mockVMs.length
        ),
      };
      resolve(stats);
    }, 300);
  });
};

/**
 * Start a virtual machine
 * @param {string} vmId - The VM ID
 * @returns {Promise<Object>} Updated VM object
 */
export const startVM = async (vmId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const vm = mockVMs.find((v) => v.id === vmId);
      if (vm) {
        vm.status = 'running';
        resolve(vm);
      } else {
        reject(new Error(`VM with ID ${vmId} not found`));
      }
    }, 1000);
  });
};

/**
 * Stop a virtual machine
 * @param {string} vmId - The VM ID
 * @returns {Promise<Object>} Updated VM object
 */
export const stopVM = async (vmId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const vm = mockVMs.find((v) => v.id === vmId);
      if (vm) {
        vm.status = 'stopped';
        vm.cpuUsage = 0;
        vm.memoryUsage = 0;
        resolve(vm);
      } else {
        reject(new Error(`VM with ID ${vmId} not found`));
      }
    }, 1000);
  });
};

/**
 * Pause a virtual machine
 * @param {string} vmId - The VM ID
 * @returns {Promise<Object>} Updated VM object
 */
export const pauseVM = async (vmId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const vm = mockVMs.find((v) => v.id === vmId);
      if (vm) {
        vm.status = 'paused';
        vm.cpuUsage = 0;
        resolve(vm);
      } else {
        reject(new Error(`VM with ID ${vmId} not found`));
      }
    }, 1000);
  });
};
