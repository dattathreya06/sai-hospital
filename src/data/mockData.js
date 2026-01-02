export const DEPARTMENTS = [
    { id: 1, name: "Emergency & Critical Care", icon: "Siren", doctorCount: 12, appointments: 45, hasEmergency: true },
    { id: 2, name: "Robotic Knee Replacement", icon: "Bone", doctorCount: 4, appointments: 12, hasEmergency: false },
    { id: 3, name: "Neurology", icon: "Brain", doctorCount: 6, appointments: 28, hasEmergency: true },
    { id: 4, name: "Cardiology", icon: "Heart", doctorCount: 8, appointments: 35, hasEmergency: true },
    { id: 5, name: "General Medicine", icon: "Stethoscope", doctorCount: 15, appointments: 80, hasEmergency: false },
    { id: 6, name: "Plastic Surgery", icon: "Scalpel", doctorCount: 3, appointments: 8, hasEmergency: false },
    { id: 7, name: "Episurf", icon: "Activity", doctorCount: 2, appointments: 5, hasEmergency: false },
    { id: 8, name: "General Surgery", icon: "Activity", doctorCount: 10, appointments: 22, hasEmergency: true },
    { id: 9, name: "Cardiothoracic Surgery", icon: "HeartPulse", doctorCount: 5, appointments: 10, hasEmergency: true },
    { id: 10, name: "Orthopedics", icon: "Bone", doctorCount: 9, appointments: 40, hasEmergency: false },
    { id: 11, name: "Physiotherapy", icon: "Activity", doctorCount: 6, appointments: 30, hasEmergency: false },
    { id: 12, name: "ENT", icon: "Ear", doctorCount: 4, appointments: 18, hasEmergency: false },
    { id: 13, name: "Pulmonology", icon: "Wind", doctorCount: 4, appointments: 15, hasEmergency: true },
    { id: 14, name: "Dental Care", icon: "Smile", doctorCount: 3, appointments: 25, hasEmergency: false },
    { id: 15, name: "Vascular Surgery", icon: "Activity", doctorCount: 3, appointments: 7, hasEmergency: true },
    { id: 16, name: "Bariatric Surgery", icon: "Activity", doctorCount: 2, appointments: 4, hasEmergency: false },
];

export const DOCTORS = [
    { id: 101, name: "Dr. Sarah Johnson", dept: "Cardiology", status: "Available", patientsWaiting: 3, shift: "Morning" },
    { id: 102, name: "Dr. Ankit Patel", dept: "Emergency", status: "In Surgery", patientsWaiting: 0, shift: "Morning" },
    { id: 103, name: "Dr. Emily Chen", dept: "Neurology", status: "Available", patientsWaiting: 5, shift: "Evening" },
    { id: 104, name: "Dr. Michael Ross", dept: "General Medicine", status: "On Break", patientsWaiting: 2, shift: "Morning" },
    { id: 105, name: "Dr. Priya Sharma", dept: "Cardiology", status: "Available", patientsWaiting: 1, shift: "Night" },
];

export const EMERGENCY_CASES = [
    { id: 'E1', patient: 'John Doe', condition: 'Cardiac Arrest', severity: 'Critical', time: '10:05 AM', assignedTo: 'Dr. Sarah Johnson' },
    { id: 'E2', patient: 'Jane Smith', condition: 'Severe Trauma', severity: 'Critical', time: '10:15 AM', assignedTo: 'Dr. Ankit Patel' },
    { id: 'E3', patient: 'Robert Brown', condition: 'Stroke Symptoms', severity: 'High', time: '10:30 AM', assignedTo: 'Dr. Emily Chen' },
];

export const APPOINTMENTS_TODAY = [
    { id: 1, patient: "Alice Cooper", doctor: "Dr. Sarah Johnson", time: "09:00 AM", type: "Checkup", status: "Completed" },
    { id: 2, patient: "Bob Marley", doctor: "Dr. Michael Ross", time: "10:00 AM", type: "Follow-up", status: "In Progress" },
    { id: 3, patient: "Charlie Chaplin", doctor: "Dr. Emily Chen", time: "11:30 AM", type: "New Patient Service", status: "Pending" },
    { id: 4, patient: "David Bowie", doctor: "Dr. Ankit Patel", time: "12:00 PM", type: "Emergency", status: "Waiting" },
];

export const STATS = {
    totalDoctors: 84,
    appointmentsToday: 134,
    emergencyActive: 6,
    revenue: 125000,
};
