import { Scenario } from '../game/ScenarioManager';

const domesticDispute: Scenario = {
  id: 'domestic_dispute',
  name: 'Domestic Dispute',
  description: 'Respond to a domestic dispute with multiple injured victims and evidence to secure.',
  timeLimitSeconds: 300,
  objectives: [
    { id: 'obj_help_victim', description: 'Help the wounded victim', completed: false },
    { id: 'obj_secure_weapon', description: 'Secure the gun as evidence', completed: false },
    { id: 'obj_interview_witnesses', description: 'Interview witnesses', completed: false },
    { id: 'obj_protect_scene', description: 'Protect crime scene from contamination', completed: false }
  ],
  npcData: [
    {
      id: 'npc_victim_1',
      type: 'mixamo_injured_victim',
      position: { x: 2, y: 0, z: 3 },
      rotationY: 0,
      isInjured: true,
      objectiveId: 'obj_help_victim'
    },
    {
      id: 'npc_witness_1',
      type: 'mixamo_police_officer',
      position: { x: -3, y: 0, z: 1 },
      rotationY: Math.PI,
      isInjured: false,
      objectiveId: 'obj_interview_witnesses'
    }
  ],
  evidenceData: [
    {
      id: 'evidence_weapon',
      type: 'weapon_pistol',
      position: { x: 0, y: 0, z: 5 },
      rotationY: Math.PI / 4,
      objectiveId: 'obj_secure_weapon'
    }
  ],
  contaminationZones: [
    {
      id: 'contam_zone_1',
      position: { x: 5, y: 0, z: 0 },
      objectiveId: 'obj_protect_scene'
    }
  ],
  environmentModules: ['room_1'],
  randomizedElements: {}
};

const scenarios: Scenario[] = [
  domesticDispute
  // Additional scenarios can be added here
];

export default scenarios;
