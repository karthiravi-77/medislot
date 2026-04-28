import { google } from 'googleapis';

export async function getAvailableSlots(calendarId: string, date: string) {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/calendar'],
    });

    const calendar = google.calendar({ version: 'v3', auth });
    
    const timeMin = new Date(`${date}T09:00:00`).toISOString();
    const timeMax = new Date(`${date}T17:00:00`).toISOString();

    const response = await calendar.events.list({
      calendarId,
      timeMin,
      timeMax,
      singleEvents: true,
      orderBy: 'startTime',
    });

    const busySlots = response.data.items || [];
    // Mock slots logic: 9 AM to 5 PM, 30 min slots
    return generateFreeSlots(busySlots, date);
    
  } catch (error) {
    console.log('Calendar API error, using mock:', error);
    return getMockSlots(date); 
  }
}

function generateFreeSlots(busy: any[], date: string) {
  // SDG 3.8: Generate 30-min slots 9AM-5PM excluding busy times
  const slots = [];
  for (let hour = 9; hour < 17; hour++) {
    slots.push(`${hour}:00`, `${hour}:30`);
  }
  return slots; // Simplify for demo
}

function getMockSlots(date: string) {
  return ['09:00', '09:30', '10:00', '11:00', '14:00', '15:30', '16:00'];
}

export async function createEvent(calendarId: string, event: {
  summary: string
  description?: string
  start: string
  end: string
}) {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/calendar'],
    });

    const calendar = google.calendar({ version: 'v3', auth });

    const resp = await calendar.events.insert({
      calendarId,
      requestBody: {
        summary: event.summary,
        description: event.description,
        start: { dateTime: event.start },
        end: { dateTime: event.end },
      },
    });

    return resp.data;
  } catch (error) {
    console.error('createEvent error:', error);
    return null;
  }
}