"use client";

import React, { useState } from 'react';

type InstructionPageProps = {
  onNext: () => void;
};

export default function InstructionPage({ onNext }: InstructionPageProps) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="glass-panel" style={{ maxWidth: '800px' }}>
      <h2 className="title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Important Instructions / મહત્વની સૂચનાઓ</h2>
      <div style={{ textAlign: 'center', background: 'rgba(255, 69, 58, 0.15)', border: '1px solid rgba(255, 69, 58, 0.5)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
        <p style={{ color: '#ff6b6b', fontSize: '1.1rem', margin: 0, fontWeight: 'bold', letterSpacing: '0.5px' }}>
          Cultural Night is only allowed for students of Government Engineering College, Palanpur.
        </p>
      </div>
      
      <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '10px', marginBottom: '2rem', lineHeight: '1.6' }}>
        <h3 style={{ color: 'var(--primary-gold)', marginBottom: '1rem', borderBottom: '1px solid rgba(212, 175, 55, 0.3)', paddingBottom: '0.5rem' }}>
          English Instructions:
        </h3>
        <ul style={{ paddingLeft: '1.5rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>It is compulsory for all students to carry their college ID card for entry.</li>
          <li>If a family member comes with you, they must carry a valid Aadhaar card for verification (either a physical copy or a DigiLocker version is acceptable).</li>
          <li>Students must enter their official college email ID (e.g., enrollment@gecpalanpur.ac.in).</li>
          <li>If a student does not have an official college email ID, they are permitted to use their personal email ID.</li>
          <li>Ensure that all the information provided is accurate and correct.</li>
        </ul>

        <h3 style={{ color: 'var(--primary-gold)', marginBottom: '1rem', borderBottom: '1px solid rgba(212, 175, 55, 0.3)', paddingBottom: '0.5rem' }}>
          ગુજરાતી સૂચનાઓ:
        </h3>
        <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>તમામ વિદ્યાર્થીઓ માટે પ્રવેશ માટે કોલેજ આઈડી કાર્ડ લાવવું ફરજિયાત છે.</li>
          <li>જો કોઈ પરિવારનો સભ્ય તમારી સાથે આવે, તો તેમને ઓળખ માટે માન્ય આધાર કાર્ડ લાવવું જરૂરી છે (ફિઝિકલ કોપી અથવા DigiLocker સ્વીકાર્ય છે).</li>
          <li>વિદ્યાર્થીઓએ પોતાનો ઓફિશિયલ કોલેજ ઈમેઇલ આઈડી દાખલ કરવો ફરજિયાત છે (જેમ કે enrollment@gecpalanpur.ac.in).</li>
          <li>જો વિદ્યાર્થીઓ પાસે ઓફિશિયલ કોલેજ ઈમેઇલ આઈડી ન હોય, તો તેઓ પોતાનો વ્યક્તિગત ઈમેઇલ આઈડી ઉપયોગ કરી શકે છે.</li>
          <li>આપેલી બધી માહિતી સાચી અને યોગ્ય હોવાની ખાતરી કરો.</li>
        </ul>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '2rem', background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '8px', border: '1px dashed var(--primary-gold)' }}>
        <input 
          type="checkbox" 
          id="agreement" 
          checked={agreed} 
          onChange={(e) => setAgreed(e.target.checked)} 
          style={{ width: '24px', height: '24px', cursor: 'pointer', flexShrink: 0, marginTop: '0.2rem' }}
        />
        <label htmlFor="agreement" style={{ color: 'var(--text-light)', cursor: 'pointer', fontSize: '1rem', lineHeight: '1.4', margin: 0 }}>
          I have carefully read all the above instructions and will strictly follow them.<br/>
          <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>મેં ઉપરોક્ત તમામ સૂચનાઓ ધ્યાનપૂર્વક વાંચી છે અને હું તમામ સૂચનાઓનું કડક પાલન કરીશ.</span>
        </label>
      </div>

      <button 
        className="btn-submit" 
        onClick={onNext} 
        disabled={!agreed}
        style={{ marginTop: 0 }}
      >
        Proceed to Registration
      </button>
    </div>
  );
}
