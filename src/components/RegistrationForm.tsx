"use client";

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

export type FamilyMember = {
  relation: string;
  fullName: string;
  aadharNo: string;
};

export type RegistrationFormData = {
  fullName: string;
  enrollmentNo: string;
  department: string;
  semester: string;
  email: string;
  phone: string;
  familyMembers: FamilyMember[];
};

type RegistrationFormProps = {
  onSuccess: (ticketData: any) => void;
};

export default function RegistrationForm({ onSuccess }: RegistrationFormProps) {
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    enrollmentNo: '',
    department: 'Computer',
    semester: '',
    email: '',
    phone: '',
    familyMembers: [],
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let newValue = value;

    // Enforce only digits for specific fields
    if (['enrollmentNo', 'semester', 'phone'].includes(name)) {
      newValue = value.replace(/\D/g, '');
    }

    // Cap phone length to exactly 10 digits on typing
    if (name === 'phone' && newValue.length > 10) {
      newValue = newValue.slice(0, 10);
    }

    setFormData(prev => ({ ...prev, [name]: newValue }));
  };

  const handleFamilyMemberChange = (index: number, field: string, value: string) => {
    setFormData(prev => {
      let newValue = value;
      // Enforce only digits for Aadhar No.
      if (field === 'aadharNo') {
        newValue = value.replace(/\D/g, '');
        if (newValue.length > 12) {
          newValue = newValue.slice(0, 12);
        }
      }

      const updatedFamily = [...prev.familyMembers];
      updatedFamily[index] = { ...updatedFamily[index], [field]: newValue };
      return { ...prev, familyMembers: updatedFamily };
    });
  };

  const addFamilyMember = () => {
    setFormData(prev => ({
      ...prev,
      familyMembers: [...prev.familyMembers, { relation: 'Father', fullName: '', aadharNo: '' }]
    }));
  };

  const removeFamilyMember = (index: number) => {
    setFormData(prev => {
      const updatedFamily = prev.familyMembers.filter((_, i) => i !== index);
      return { ...prev, familyMembers: updatedFamily };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Basic frontend validation
    if (!formData.fullName || !formData.enrollmentNo || !formData.email || !formData.phone || !formData.semester) {
      setError("Please fill out all required fields.");
      setLoading(false);
      return;
    }

    if (formData.phone.length !== 10) {
      setError("Phone Number must be exactly 10 digits long.");
      setLoading(false);
      return;
    }

    // Family Member Validation
    const hasEmptyFamilyMember = formData.familyMembers.some(
      fm => !fm.fullName || !fm.aadharNo
    );
    if (hasEmptyFamilyMember) {
      setError("Please fill out all fields for added family members.");
      setLoading(false);
      return;
    }

    const hasInvalidAadhar = formData.familyMembers.some(
      fm => fm.aadharNo.length !== 12
    );
    if (hasInvalidAadhar) {
      setError("Aadhar Number must be exactly 12 digits for all family members.");
      setLoading(false);
      return;
    }

    try {
      const payload = {
        ...formData,
        tickets: 1 + formData.familyMembers.length
      };

      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      onSuccess({
        ...payload,
        ticketId: data.ticketId,
        eventDate: data.eventDate
      });

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel">
      <h2 className="title">Join the Celebration</h2>
      <p className="subtitle">Register for the Annual Cultural Night</p>
      
      {error && <div className="global-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group flex-row-mobile-col">
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
             <label htmlFor="fullName">Full Name</label>
             <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="Enter your full name" />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label htmlFor="enrollmentNo">Enrollment No.</label>
            <input type="text" inputMode="numeric" pattern="[0-9]*" id="enrollmentNo" name="enrollmentNo" value={formData.enrollmentNo} onChange={handleChange} required placeholder="e.g. 190410107000" />
          </div>
        </div>

        <div className="form-group flex-row-mobile-col">
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label htmlFor="department">Department</label>
            <select id="department" name="department" value={formData.department} onChange={handleChange}>
              <option value="Computer">Computer</option>
              <option value="Electrical">Electrical</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Civil">Civil</option>
              <option value="Mining">Mining</option>
            </select>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label htmlFor="semester">Semester</label>
            <input type="text" inputMode="numeric" pattern="[0-9]*" id="semester" name="semester" value={formData.semester} onChange={handleChange} required placeholder="e.g. 1, 2, 3, 4" />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email (Mandatorily College Email If you don't have one provide personal)</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="enrollment@gecpalanpur.ac.in" />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone No.</label>
          <input type="text" inputMode="numeric" pattern="[0-9]*" maxLength={10} id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="9876543210" />
        </div>

        {/* Dynamic Family Members Section */}
        <div className="family-section">
            <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '0.5rem', marginBottom: '1rem', marginTop: '2rem' }}>
              Family Members
            </h3>
            
            {formData.familyMembers.length === 0 && (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>No family members added. You will receive 1 ticket.</p>
            )}

            {formData.familyMembers.map((member, index) => (
              <div key={index} className="family-member-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--primary-gold)', fontWeight: 600 }}>Member {index + 1}</span>
                      <button type="button" onClick={() => removeFamilyMember(index)} className="btn-remove">
                         <Trash2 size={16} /> Remove
                      </button>
                  </div>
                  
                  <div className="grid-1-2-mobile-col">
                      <div className="form-group" style={{ margin: 0 }}>
                          <label>Relation</label>
                          <select value={member.relation} onChange={(e) => handleFamilyMemberChange(index, 'relation', e.target.value)}>
                              <option value="Father">Father</option>
                              <option value="Mother">Mother</option>
                              <option value="Brother">Brother</option>
                              <option value="Sister">Sister</option>
                          </select>
                      </div>
                      <div className="form-group" style={{ margin: 0 }}>
                          <label>Full Name</label>
                          <input type="text" required placeholder="Enter full name" value={member.fullName} onChange={(e) => handleFamilyMemberChange(index, 'fullName', e.target.value)} />
                      </div>
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                      <label>Aadhar No. Of Parent/Family Member</label>
                      <input type="text" inputMode="numeric" pattern="[0-9]*" maxLength={12} required placeholder="123456789012" value={member.aadharNo} onChange={(e) => handleFamilyMemberChange(index, 'aadharNo', e.target.value)} />
                  </div>
              </div>
            ))}

            <button type="button" onClick={addFamilyMember} className="btn-secondary" style={{ marginTop: '0.5rem' }}>
               <Plus size={18} /> Add Family Member
            </button>
        </div>

        <button type="submit" className="btn-submit" disabled={loading} style={{ marginTop: '2.5rem' }}>
          {loading ? 'Processing...' : `Secure Ticket (${formData.familyMembers.length + 1} Total)`}
        </button>
      </form>
    </div>
  );
}
