import React, { useState, useCallback, useEffect } from 'react';
import Modal from '../Common/Modal';
import { useCarbon } from '../../hooks/useCarbon';
import { validateProfilePayload } from '../../utils/inputSanitizer';

/**
 * ProfileModal renders the profile update form within an accessible modal.
 * Guides the user in setting name and target budget limits.
 *
 * @param {object} props
 * @param {boolean} props.isOpen - Dictates if the modal is shown.
 * @param {function} props.onClose - Dismissal callback function.
 * @returns {React.ReactElement|null} Settings dialog.
 * @carbon-relevance Empowers the user to redefine their target carbon budget, motivating reductions when lowered.
 */
export function ProfileModal({ isOpen, onClose }) {
  const { profile, updateProfile } = useCarbon();
  
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Sync state variables when modal opens
  useEffect(() => {
    if (isOpen && profile) {
      setName(profile.name);
      setTarget(String(profile.target));
      setError('');
      setSuccess(false);
    }
  }, [isOpen]);

  /**
   * Submission handler for profile adjustments.
   * Runs inputs through centralized validation layers before dispatching.
   *
   * @param {Event} e - Submission form event.
   */
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const payload = {
      name: name.trim(),
      target: parseFloat(target)
    };

    const validation = validateProfilePayload(payload);
    if (!validation.valid) {
      setError(validation.error || 'Please check your input fields.');
      return;
    }

    updateProfile(validation.sanitized);
    setSuccess(true);
    
    // Auto close modal after successful save
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1000);
  }, [name, target, updateProfile, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="👤 Edit Profile Settings">
      <form noValidate onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {error && (
          <div role="alert" style={{ color: 'var(--accent-red)', padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '4px', fontSize: '0.9rem' }}>
            ⚠️ {error}
          </div>
        )}
        {success && (
          <div role="status" style={{ color: 'var(--brand-emerald)', padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '4px', fontSize: '0.9rem' }}>
            ✅ Settings updated successfully!
          </div>
        )}

        <div className="form-group">
          <label htmlFor="profile-name" className="form-label">Full Name</label>
          <input 
            id="profile-name"
            type="text"
            className="form-input"
            required
            maxLength={50}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Eco Champion"
            disabled={success}
          />
        </div>

        <div className="form-group">
          <label htmlFor="profile-target" className="form-label">Monthly Target Budget (kg CO2e)</label>
          <input 
            id="profile-target"
            type="number"
            className="form-input"
            required
            min={50}
            max={5000}
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="e.g. 400"
            disabled={success}
          />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Sustainable target range: 50 kg to 5000 kg. Global target average: 300 kg.
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
          <button 
            type="submit" 
            className="btn btn-primary"
            style={{ flex: 1 }}
            disabled={success}
          >
            {success ? 'Saving...' : 'Save Settings'}
          </button>
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={onClose}
            disabled={success}
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default ProfileModal;
