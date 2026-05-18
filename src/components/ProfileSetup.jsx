import { useState } from 'react';
import { User, Save, X } from 'lucide-react';

export default function ProfileSetup({ profile, onSave, onClose }) {
  const [age, setAge] = useState(profile?.age || '');
  const [gender, setGender] = useState(profile?.gender || 'male');
  const [error, setError] = useState('');

  const handleSave = () => {
    const numAge = Number(age);
    if (!age || numAge < 2 || numAge > 120) {
      setError('Please enter a valid age (2–120)');
      return;
    }
    setError('');
    onSave({ age: numAge, gender });
  };

  return (
    <div className="profile-overlay" onClick={onClose}>
      <div className="profile-modal" onClick={e => e.stopPropagation()}>
        <div className="profile-modal-header">
          <div className="profile-modal-icon">
            <User size={20} />
          </div>
          <div>
            <h2 className="profile-modal-title">Your Profile</h2>
            <p className="profile-modal-sub">Set your age &amp; gender for personalized calorie recommendations</p>
          </div>
          <button className="profile-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="profile-form">
          <div className="form-group">
            <label className="form-label" htmlFor="profile-age">Age</label>
            <input
              id="profile-age"
              className="form-input"
              type="number"
              min="2"
              max="120"
              placeholder="e.g. 25"
              value={age}
              onChange={e => setAge(e.target.value)}
            />
            {error && <div className="form-error">{error}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Gender</label>
            <div className="gender-toggle">
              <button
                type="button"
                className={`gender-btn ${gender === 'male' ? 'active' : ''}`}
                onClick={() => setGender('male')}
              >
                Male
              </button>
              <button
                type="button"
                className={`gender-btn ${gender === 'female' ? 'active' : ''}`}
                onClick={() => setGender('female')}
              >
                Female
              </button>
            </div>
          </div>

          <button className="form-btn" onClick={handleSave}>
            <Save size={16} /> Save Profile
          </button>
        </div>
      </div>
    </div>
  );
}
