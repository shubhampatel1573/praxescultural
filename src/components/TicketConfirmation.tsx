"use client";

import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import { Download, CheckCircle } from 'lucide-react';
import { RegistrationFormData } from './RegistrationForm';

type TicketData = RegistrationFormData & {
  ticketId: string;
  eventDate: string;
  tickets: number;
};

type TicketConfirmationProps = {
  data: TicketData;
};

export default function TicketConfirmation({ data }: TicketConfirmationProps) {
  const ticketRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (ticketRef.current) {
      try {
        const canvas = await html2canvas(ticketRef.current, {
          scale: 2,
          backgroundColor: '#1A151C', // Matches the ticket background
        });
        const image = canvas.toDataURL('image/png', 1.0);
        const link = document.createElement('a');
        link.download = `CulturalNight_${data.ticketId}.png`;
        link.href = image;
        link.click();
      } catch (err) {
        console.error("Failed to download ticket", err);
      }
    }
  };

  return (
    <div className="glass-panel" style={{ textAlign: 'center' }}>
      <CheckCircle size={48} color="var(--success)" style={{ marginBottom: '1rem' }} />
      <h2 className="title" style={{ fontSize: '2rem' }}>Registration Successful!</h2>
      
      <div 
        ref={ticketRef} 
        className="ticket-container" 
        style={{ margin: '2rem auto', maxWidth: '450px', textAlign: 'left' }}
      >
        <div className="ticket-header">
          <h2>CULTURAL NIGHT</h2>
          <p style={{ margin: '0.5rem 0 0', opacity: 0.8 }}>Festival of Colors and Joy</p>
          <div style={{
            marginTop: '1rem', 
            background: 'rgba(255, 255, 255, 0.1)', 
            padding: '0.5rem 1rem', 
            borderRadius: '6px', 
            border: '1px dashed var(--bg-dark)', 
            color: 'var(--bg-dark)', 
            fontSize: '0.85rem', 
            fontWeight: 700 
          }}>
            Download it for your personal proof when making an offline payment.
          </div>
        </div>
        
        <div className="ticket-body" style={{ padding: '1.5rem', gap: '1rem' }}>
          
          <div className="ticket-detail">
            <span className="ticket-label">Student Details</span>
            <span className="ticket-value">{data.fullName} ({data.enrollmentNo})</span>
          </div>
          
          {data.familyMembers && data.familyMembers.length > 0 && (
            <div className="ticket-detail row" style={{ flexDirection: 'column' }}>
               <span className="ticket-label" style={{ marginBottom: '0.5rem' }}>Family Members ({data.familyMembers.length})</span>
               <div style={{ display: 'grid', gap: '0.5rem' }}>
                  {data.familyMembers.map((fm, idx) => (
                    <div key={idx} style={{ fontSize: '0.95rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderRadius: '4px' }}>
                      <strong>{fm.relation}:</strong> {fm.fullName}
                    </div>
                  ))}
               </div>
            </div>
          )}
          
          <div className="ticket-detail row">
            <div className="ticket-detail">
              <span className="ticket-label">Total Tickets</span>
              <span className="ticket-value">{data.tickets} (Student + Family)</span>
            </div>
            <div className="ticket-detail">
              <span className="ticket-label">Entry Fee</span>
              <span className="ticket-value">₹ 100 / person</span>
            </div>
          </div>

          <div style={{
            marginTop: '1rem',
            background: 'var(--primary-gold)',
            color: '#000',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)'
          }}>
            <span style={{ fontSize: '1.1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Total Amount:</span>
            <span style={{ fontSize: '1.6rem', fontWeight: 900 }}>₹ {data.tickets * 100}</span>
          </div>

          <div className="ticket-detail row">
            <div className="ticket-detail">
              <span className="ticket-label">Date & Time</span>
              <span className="ticket-value" style={{ fontSize: '1rem' }}>{data.eventDate}</span>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <span className="ticket-id">{data.ticketId}</span>
          </div>
        </div>
      </div>

      <button onClick={handleDownload} className="btn-download">
        <Download size={20} />
        Download Ticket
      </button>
    </div>
  );
}
