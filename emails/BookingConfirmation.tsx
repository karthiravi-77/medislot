import React from 'react';

export default function BookingConfirmation({ patientName, doctorName, datetime, bookingId, reason }: {
  patientName: string;
  doctorName: string;
  datetime: string;
  bookingId: string;
  reason?: string;
}) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', color: '#222' }}>
      <h2>Appointment Confirmed!</h2>
      <p>Hi {patientName},</p>
      <p>Your appointment with <b>{doctorName}</b> is confirmed.</p>
      <ul>
        <li><b>Date & Time:</b> {datetime}</li>
        <li><b>Booking ID:</b> {bookingId}</li>
        {reason && <li><b>Reason:</b> {reason}</li>}
      </ul>
      <p>For urgent help: <b>iCall 9152987821 (India)</b> | <b>988 (USA)</b></p>
      <p>Thank you for using MediSlot!</p>
    </div>
  );
}

