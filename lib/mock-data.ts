export interface Facility {
  id: string;
  name: string;
  location: string;
  occupancy: number;
  revenue: number;
}

export interface Patient {
  id: string;
  facility: string;
  admissionDate: string;
  status: 'Active' | 'Discharged' | 'Pending';
  payer: string;
}

export const facilities: Facility[] = [
  { id: '1', name: 'HealPath Columbus', location: 'Columbus, OH', occupancy: 92, revenue: 125000 },
  { id: '2', name: 'HealPath Cleveland', location: 'Cleveland, OH', occupancy: 78, revenue: 98000 },
  { id: '3', name: 'HealPath Cincinnati', location: 'Cincinnati, OH', occupancy: 85, revenue: 110000 },
];

export const recentIntakes: Patient[] = [
  { id: 'PH-8821', facility: 'Columbus', admissionDate: '2024-05-10', status: 'Active', payer: 'Medicaid' },
  { id: 'PH-9012', facility: 'Cincinnati', admissionDate: '2024-05-11', status: 'Pending', payer: 'Aetna' },
  { id: 'PH-4432', facility: 'Cleveland', admissionDate: '2024-05-12', status: 'Active', payer: 'Cigna' },
];