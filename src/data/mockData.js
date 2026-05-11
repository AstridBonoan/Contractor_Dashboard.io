export const trades = ['HVAC', 'Plumbing', 'Electrical', 'General']

export const jobs = [
  {
    id: 'J-1042',
    title: 'Heat pump tune-up',
    customer: 'Riverbend Apartments',
    trade: 'HVAC',
    status: 'in_progress',
    tech: 'M. Santos',
    scheduled: '2026-05-11T09:00',
    address: '1200 Oak Ln',
  },
  {
    id: 'J-1041',
    title: 'Emergency leak — main line',
    customer: 'Harper Residence',
    trade: 'Plumbing',
    status: 'dispatched',
    tech: 'J. Okonkwo',
    scheduled: '2026-05-11T10:30',
    address: '88 Cedar St',
  },
  {
    id: 'J-1040',
    title: 'Panel upgrade (200A)',
    customer: 'Northside Clinic',
    trade: 'Electrical',
    status: 'scheduled',
    tech: 'A. Chen',
    scheduled: '2026-05-12T08:00',
    address: '400 Market Ave',
  },
  {
    id: 'J-1039',
    title: 'Duct cleaning + sanitizing',
    customer: 'Lakeshore HOA',
    trade: 'HVAC',
    status: 'completed',
    tech: 'M. Santos',
    scheduled: '2026-05-10T14:00',
    address: '55 Lake Dr',
  },
  {
    id: 'J-1038',
    title: 'Water heater replacement',
    customer: 'Martinez Home',
    trade: 'Plumbing',
    status: 'scheduled',
    tech: 'J. Okonkwo',
    scheduled: '2026-05-11T15:00',
    address: '3 Birch Ct',
  },
]

export const jobStatuses = [
  { id: 'scheduled', label: 'Scheduled' },
  { id: 'dispatched', label: 'Dispatched' },
  { id: 'in_progress', label: 'On site' },
  { id: 'completed', label: 'Completed' },
]

export const customers = [
  {
    id: 'C-501',
    name: 'Riverbend Apartments',
    phone: '(555) 201-8890',
    email: 'ops@riverbend.example',
    tradeFocus: 'HVAC',
    jobsYtd: 14,
    lifetime: 48200,
  },
  {
    id: 'C-502',
    name: 'Northside Clinic',
    phone: '(555) 310-2211',
    email: 'facilities@northside.example',
    tradeFocus: 'Electrical',
    jobsYtd: 6,
    lifetime: 22150,
  },
  {
    id: 'C-503',
    name: 'Lakeshore HOA',
    phone: '(555) 914-0044',
    email: 'board@lakeshorehoa.example',
    tradeFocus: 'General',
    jobsYtd: 22,
    lifetime: 67890,
  },
  {
    id: 'C-504',
    name: 'Harper Residence',
    phone: '(555) 772-1198',
    email: 's.harper@example.com',
    tradeFocus: 'Plumbing',
    jobsYtd: 3,
    lifetime: 4200,
  },
]

export const invoices = [
  {
    id: 'INV-24089',
    customer: 'Riverbend Apartments',
    amount: 2450,
    status: 'sent',
    due: '2026-05-18',
  },
  {
    id: 'INV-24088',
    customer: 'Northside Clinic',
    amount: 8900,
    status: 'overdue',
    due: '2026-05-01',
  },
  {
    id: 'INV-24087',
    customer: 'Lakeshore HOA',
    amount: 3200,
    status: 'paid',
    due: '2026-05-09',
  },
  {
    id: 'INV-24086',
    customer: 'Martinez Home',
    amount: 1850,
    status: 'draft',
    due: '—',
  },
]

export const team = [
  { id: 'T1', name: 'M. Santos', trade: 'HVAC', color: '#38bdf8' },
  { id: 'T2', name: 'J. Okonkwo', trade: 'Plumbing', color: '#4ade80' },
  { id: 'T3', name: 'A. Chen', trade: 'Electrical', color: '#fbbf24' },
]

export const scheduleSlots = [
  { day: 'Mon', date: 'May 11', blocks: [
    { start: '08:00', end: '10:00', techId: 'T1', label: 'Tune-ups (3 units)' },
    { start: '10:30', end: '12:30', techId: 'T2', label: 'Leak assessment' },
  ]},
  { day: 'Tue', date: 'May 12', blocks: [
    { start: '08:00', end: '12:00', techId: 'T3', label: 'Panel upgrade' },
    { start: '13:00', end: '15:00', techId: 'T1', label: 'Follow-up visit' },
  ]},
  { day: 'Wed', date: 'May 13', blocks: [
    { start: '09:00', end: '11:00', techId: 'T2', label: 'Rough-in inspection' },
  ]},
  { day: 'Thu', date: 'May 14', blocks: [
    { start: '08:00', end: '11:30', techId: 'T1', label: 'Install — RTU #2' },
    { start: '12:00', end: '16:00', techId: 'T3', label: 'Generator tie-in' },
  ]},
  { day: 'Fri', date: 'May 15', blocks: [
    { start: '08:00', end: '12:00', techId: 'T2', label: 'Water heater swap' },
  ]},
]

export const revenueSummary = {
  mtd: 128400,
  mtdChange: 12.4,
  outstanding: 28400,
  collected: 99900,
  avgTicket: 842,
}
