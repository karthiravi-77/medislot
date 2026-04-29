export type Doctor = {
	id: string;
	name: string;
	calendarId: string;
	sdgTarget: string;
	specialization: string;
	specialty: string;
	qualification: string;
	avatar: string;
	avatarColor: string;
	avatarInitials: string;
	rating: number;
	experience: number;
	fee: number;
	languages: string[];
	available: boolean;
};

export type TimeSlot = {
  datetime: string
  time: string
  available: boolean
}

export type VisitType = 'new-patient' | 'follow-up' | 'emergency' | 'mental-health'

export type AppointmentStatus = 'Scheduled' | 'CheckedIn' | 'WithDoctor' | 'Completed' | 'Cancelled'

export type Booking = {
  bookingId: string
  doctorId: string
  doctorName: string
  specialty: string
  sdgTarget: string
  patientName: string
  patientEmail: string
  patientPhone?: string
  datetime: string
  reason: string
  visitType: VisitType
  status: AppointmentStatus
  googleEventId?: string
  createdAt: string
}

export type BookingConfirmation = {
  bookingId: string
  doctorName: string
  patientName: string
  patientEmail: string
  datetime: string
  visitType: VisitType
}

export const VISIT_TYPE_LABELS: Record<VisitType, string> = {
  'new-patient': 'New Patient',
  'follow-up': 'Follow-up',
  'emergency': 'Emergency',
  'mental-health': 'Mental Health',
}

export const VISIT_TYPE_COLORS: Record<VisitType, string> = {
  'new-patient': 'bg-blue-50 text-blue-600 border-blue-200',
  'follow-up': 'bg-green-50 text-green-600 border-green-200',
  'emergency': 'bg-red-50 text-red-600 border-red-200',
  'mental-health': 'bg-purple-50 text-purple-600 border-purple-200',
}

export const STATUS_COLORS: Record<AppointmentStatus, string> = {
  'Scheduled': 'bg-amber-50 text-amber-600 border-amber-200',
  'CheckedIn': 'bg-blue-50 text-blue-600 border-blue-200',
  'WithDoctor': 'bg-purple-50 text-purple-600 border-purple-200',
  'Completed': 'bg-green-50 text-green-600 border-green-200',
  'Cancelled': 'bg-red-50 text-red-600 border-red-200',
}

export const STATUS_FLOW: AppointmentStatus[] = ['Scheduled', 'CheckedIn', 'WithDoctor', 'Completed']

export const STATUS_ICONS: Record<AppointmentStatus, string> = {
  'Scheduled': '📅',
  'CheckedIn': '🏥',
  'WithDoctor': '👨‍⚕️',
  'Completed': '✅',
  'Cancelled': '❌',
}

export const SDG_COLORS: Record<string, string> = {
  '3.1': 'bg-rose-50 text-rose-600 border-rose-200',
  '3.4': 'bg-purple-50 text-purple-600 border-purple-200',
  '3.8': 'bg-green-50 text-green-600 border-green-200',
}

export const SDG_LABELS: Record<string, string> = {
  '3.1': 'SDG 3.1 Maternal',
  '3.4': 'SDG 3.4 Mental',
  '3.8': 'SDG 3.8 Universal',
}

export const SPECIALTY_ICONS: Record<string, string> = {
  'General Medicine': '🏥',
  'Psychiatry': '🧠',
  'Obstetrics': '🤱',
  'Pediatrics': '👶',
  'Cardiology': '❤️',
}

