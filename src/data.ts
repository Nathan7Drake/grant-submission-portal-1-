import { GrantTrack, User, GrantSubmission } from './types';

export const GRANT_TRACKS: GrantTrack[] = [
  {
    id: 'track-1',
    title: 'Enterprise LLM Efficiency & Distillation',
    description: 'Funding research and development into smaller, domain-specific models, pruning techniques, and cost-efficient fine-tuning pipelines to reduce enterprise inference costs.',
    maxFunding: 150000,
    icon: 'Cpu',
    requirements: [
      'Proof of concept with open-source models (e.g., Llama, Gemma)',
      'A clear methodology for measuring floating-point operations (FLOPs) and memory footprint reduction',
      'Commitment to open-sourcing the distilled weights or training methodologies'
    ]
  },
  {
    id: 'track-2',
    title: 'Secure & Private Agentic Workflows',
    description: 'Developing highly secure autonomous agent frameworks capable of processing sensitive corporate data under strict zero-trust or self-hosted environments.',
    maxFunding: 250000,
    icon: 'ShieldCheck',
    requirements: [
      'Encryption-at-rest and in-transit mechanisms for multi-agent communication',
      'Fine-grained human-in-the-loop authorization gates',
      'Integration compatibility with enterprise access controls (e.g., OAuth, Active Directory)'
    ]
  },
  {
    id: 'track-3',
    title: 'Multimodal Industrial Perception',
    description: 'Applications of multimodal models (vision-language, audio-text, spatial-temporal) in physical corporate operations, supply chain logistics, and automated manufacturing safety.',
    maxFunding: 200000,
    icon: 'Eye',
    requirements: [
      'Real-time processing capability (< 200ms latency for critical tasks)',
      'Robustness under low-bandwidth edge networking constraints',
      'Explicit ethical guardrails for physical spatial tracking'
    ]
  }
];

export const DEMO_USERS: User[] = [
  {
    id: 'user-applicant-1',
    email: 'sarah.jenkins@neotech.io',
    name: 'Dr. Sarah Jenkins',
    organization: 'NeoTech Innovations Inc.',
    role: 'applicant',
    createdAt: '2026-01-15T08:00:00Z'
  },
  {
    id: 'user-applicant-2',
    email: 'dev@quantumlabs.ai',
    name: 'Alex Rivera',
    organization: 'Quantum AI Labs',
    role: 'applicant',
    createdAt: '2026-02-10T09:30:00Z'
  },
  {
    id: 'user-admin',
    email: 'marcus.vance@capcorporate.ai',
    name: 'Marcus Vance',
    organization: 'Cap Corporate AI Investment Board',
    role: 'admin',
    createdAt: '2025-12-01T10:00:00Z'
  }
];

export const INITIAL_SUBMISSIONS: GrantSubmission[] = [
  {
    id: 'grant-001',
    applicantId: 'user-applicant-1',
    applicantName: 'Dr. Sarah Jenkins',
    applicantOrg: 'NeoTech Innovations Inc.',
    title: 'Hyper-Fast Gemma Distillation for IoT Edge Devices',
    trackId: 'track-1',
    description: 'This project aims to develop a novel quantization and task-specific distillation pipeline for Gemma-2B, enabling high-precision natural language comprehension on micro-controllers with under 1GB of memory. By leveraging structured attention pruning, we achieve a 4.2x reduction in latency with less than 1.5% degradation in benchmark performance.',
    budgetRequested: 112000,
    timelineMonths: 9,
    expectedImpact: 'Enables real-time off-grid predictive maintenance guidance for industrial wind turbines, avoiding hundreds of thousands of dollars in satellite data fees.',
    technicalArchitecture: '1. Attention-head pruning using task-specific activation weightings.\n2. 4-bit integer quantization optimized for ARM Cortex-M micro-architectures.\n3. Knowledge distillation using a server-grade Gemma-9B model as the teacher.',
    status: 'Approved',
    createdAt: '2026-06-01T14:30:00Z',
    updatedAt: '2026-06-15T11:00:00Z',
    reviews: [
      {
        id: 'rev-1',
        reviewerId: 'user-admin',
        reviewerName: 'Marcus Vance',
        previousStatus: 'Draft',
        newStatus: 'Submitted',
        comment: 'Application successfully received and validated against technical requirements.',
        createdAt: '2026-06-01T14:45:00Z'
      },
      {
        id: 'rev-2',
        reviewerId: 'user-admin',
        reviewerName: 'Marcus Vance',
        previousStatus: 'Submitted',
        newStatus: 'Under Review',
        comment: 'Assigned to the Edge AI Advisory sub-committee. Preliminary feedback is positive regarding the ARM micro-architecture benchmarks.',
        createdAt: '2026-06-05T09:15:00Z'
      },
      {
        id: 'rev-3',
        reviewerId: 'user-admin',
        reviewerName: 'Marcus Vance',
        previousStatus: 'Under Review',
        newStatus: 'Approved',
        comment: 'The board has unanimously approved the NeoTech proposal. Funding of $112,000 will be disbursed in three milestone-based tranches of 40%, 30%, and 30%. Congratulations!',
        createdAt: '2026-06-15T11:00:00Z'
      }
    ]
  },
  {
    id: 'grant-002',
    applicantId: 'user-applicant-2',
    applicantName: 'Alex Rivera',
    applicantOrg: 'Quantum AI Labs',
    title: 'Self-Healing Zero-Trust Multi-Agent Coordination Fabric',
    trackId: 'track-2',
    description: 'A sovereign agentic mesh designed for secure multi-party computation. Utilizing encrypted decentralized key exchanges, agents execute consensus-driven operations across hybrid cloud architectures without exposing underlying database credentials.',
    budgetRequested: 245000,
    timelineMonths: 12,
    expectedImpact: 'Provides financial institutions with an auditable, fully air-gapped system for automated compliance audits and real-time transaction monitoring.',
    technicalArchitecture: '1. Fully Homomorphic Encryption (FHE) for agent state files.\n2. Decentralized cryptographic signatures for decision authorization.\n3. Ephemeral isolation pods running in sandboxed WebAssembly execution runtimes.',
    status: 'Under Review',
    createdAt: '2026-06-18T10:20:00Z',
    updatedAt: '2026-06-20T16:00:00Z',
    reviews: [
      {
        id: 'rev-4',
        reviewerId: 'user-admin',
        reviewerName: 'Marcus Vance',
        previousStatus: 'Draft',
        newStatus: 'Submitted',
        comment: 'Portal submission complete.',
        createdAt: '2026-06-18T10:20:00Z'
      },
      {
        id: 'rev-5',
        reviewerId: 'user-admin',
        reviewerName: 'Marcus Vance',
        previousStatus: 'Submitted',
        newStatus: 'Under Review',
        comment: 'Securing reviewer clearance from the Cybersecurity division to evaluate homomorphic speed overheads.',
        createdAt: '2026-06-20T16:00:00Z'
      }
    ]
  },
  {
    id: 'grant-003',
    applicantId: 'user-applicant-1',
    applicantName: 'Dr. Sarah Jenkins',
    applicantOrg: 'NeoTech Innovations Inc.',
    title: 'Autonomous Drone Warehouse Inventory Scanner',
    trackId: 'track-3',
    description: 'Utilizing on-board visual-inertial odometry (VIO) and lightweight multimodal vision networks to identify mislabeled stock, damaged packaging, and shelf occupancy rates in massive manufacturing warehouses.',
    budgetRequested: 185000,
    timelineMonths: 6,
    expectedImpact: 'Brings inventory verification cycle times down from 14 days to 4 hours, and significantly enhances warehouse floor safety through automated hazard reporting.',
    technicalArchitecture: '1. Dual-camera visual-inertial SLAM for localized mapping.\n2. Custom-quantized YOLO-World architecture running locally on edge TPU boards.',
    status: 'Revision Required',
    createdAt: '2026-06-22T11:40:00Z',
    updatedAt: '2026-06-25T14:00:00Z',
    reviews: [
      {
        id: 'rev-6',
        reviewerId: 'user-admin',
        reviewerName: 'Marcus Vance',
        previousStatus: 'Draft',
        newStatus: 'Submitted',
        comment: 'Initial submission completed.',
        createdAt: '2026-06-22T11:40:00Z'
      },
      {
        id: 'rev-7',
        reviewerId: 'user-admin',
        reviewerName: 'Marcus Vance',
        previousStatus: 'Submitted',
        newStatus: 'Revision Required',
        comment: 'Please specify the exact hardware constraints for the Edge TPU boards. Is the budget sufficient to cover 5 commercial testing modules? Please update the technical architecture section accordingly.',
        createdAt: '2026-06-25T14:00:00Z'
      }
    ]
  }
];
