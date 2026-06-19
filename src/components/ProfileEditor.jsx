import React, { useState, useRef } from 'react';
import { DEFAULT_AVATARS } from '../services/profileStorage';
import { YEAR_LEVELS } from '../data/curriculumMaths';

export function ProfileEditor({ profile, profileIndex, onSave, onClose, onReset }) {
  const [name, setName] = useState(profile.name || '');
  const [age, setAge] = useState(profile.age || 7);
  const [schoolYear, setSchoolYear] = useState(profile.schoolYear ?? 2);
  const [avatar, setAvatar] = useState(profile.avatar || '🦁');
  const [avatarType, setAvatarType] = useState(profile.avatarType || 'emoji');
  const [avatarImage, setAvatarImage] = useState(profile.avatarImage || null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [activeTab, setActiveTab] = useState('emoji'); // 'emoji' | 'upload'
  const fileInputRef = useRef(null);

  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setAvatarImage(ev.target.result);
      setAvatarType('image');
      setActiveTab('upload');
    };
    reader.readAsDataURL(file);
  }

  function handleEmojiSelect(emoji) {
    setAvatar(emoji);
    setAvatarType('emoji');
    setAvatarImage(null);
  }

  function handleSave() {
    if (!name.trim()) return;
    onSave(profileIndex, {
      name: name.trim(),
      avatar,
      avatarType,
      avatarImage,
      age: Number(age),
      schoolYear: Number(schoolYear),
      isEmpty: false,
    });
    onClose();
  }

  function handleReset() {
    onReset(profileIndex);
    setShowResetConfirm(false);
    onClose();
  }

  const displayAvatar = avatarType === 'image' && avatarImage
    ? <img src={avatarImage} alt="Avatar" className="profile-editor__preview-img" />
    : <span className="profile-editor__preview-emoji">{avatar}</span>;

  return (
    <div className="profile-editor-overlay" onClick={onClose}>
      <div
        className="profile-editor"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Edit Profile"
      >
        <div className="profile-editor__header">
          <h2 className="profile-editor__title">Edit Profile</h2>
          <button className="profile-editor__close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="profile-editor__row">
          <div className="profile-editor__field">
            <label className="profile-editor__label" htmlFor="profile-age">
              Age
            </label>
            <input
              id="profile-age"
              className="profile-editor__input"
              type="number"
              min="5"
              max="16"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <div className="profile-editor__field">
            <label className="profile-editor__label" htmlFor="profile-year">
              School year
            </label>
            <select
              id="profile-year"
              className="profile-editor__input"
              value={schoolYear}
              onChange={(e) => setSchoolYear(e.target.value)}
            >
              {YEAR_LEVELS.map(level => (
                <option key={level.id} value={level.year}>{level.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Avatar preview */}
        <div className="profile-editor__avatar-preview">
          {displayAvatar}
        </div>

        {/* Name */}
        <div className="profile-editor__field">
          <label className="profile-editor__label" htmlFor="profile-name">
            Name
          </label>
          <input
            id="profile-name"
            className="profile-editor__input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={20}
            placeholder="Enter name"
            autoFocus
          />
        </div>

        {/* Avatar tabs */}
        <div className="profile-editor__avatar-tabs">
          <button
            className={`profile-editor__avatar-tab${activeTab === 'emoji' ? ' profile-editor__avatar-tab--active' : ''}`}
            onClick={() => setActiveTab('emoji')}
          >
            Emoji Avatar
          </button>
          <button
            className={`profile-editor__avatar-tab${activeTab === 'upload' ? ' profile-editor__avatar-tab--active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            Photo
          </button>
        </div>

        {activeTab === 'emoji' && (
          <div className="profile-editor__emoji-grid">
            {DEFAULT_AVATARS.map((emoji) => (
              <button
                key={emoji}
                className={`profile-editor__emoji-btn${avatar === emoji && avatarType === 'emoji' ? ' profile-editor__emoji-btn--selected' : ''}`}
                onClick={() => handleEmojiSelect(emoji)}
                aria-label={`Select ${emoji}`}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="profile-editor__upload">
            <button
              className="profile-editor__upload-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              📷 Choose from gallery
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
            {avatarImage && (
              <div className="profile-editor__upload-preview">
                <img src={avatarImage} alt="Uploaded" />
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="profile-editor__actions">
          <button
            className="profile-editor__save-btn"
            onClick={handleSave}
            disabled={!name.trim()}
          >
            Save Profile
          </button>
        </div>

        {/* Reset progress */}
        {!profile.isEmpty && (
          <div className="profile-editor__danger-zone">
            {!showResetConfirm ? (
              <button
                className="profile-editor__reset-btn"
                onClick={() => setShowResetConfirm(true)}
              >
                Reset Progress
              </button>
            ) : (
              <div className="profile-editor__confirm">
                <p>This will delete all XP, levels and quiz history for this profile. Are you sure?</p>
                <div className="profile-editor__confirm-btns">
                  <button className="profile-editor__confirm-yes" onClick={handleReset}>
                    Yes, Reset
                  </button>
                  <button className="profile-editor__confirm-no" onClick={() => setShowResetConfirm(false)}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileEditor;
