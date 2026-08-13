import { useState, useEffect } from 'react';

export default function UserForm({ editingUser, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    companyName: '',
  });

  const [errors, setErrors] = useState({});

  // Reset form or populate data when editingUser changes
  useEffect(() => {
    if (editingUser) {
      setFormData({
        name: editingUser.name || '',
        email: editingUser.email || '',
        phone: editingUser.phone || '',
        website: editingUser.website || '',
        companyName: editingUser.company?.name || editingUser.companyName || '',
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        website: '',
        companyName: '',
      });
    }
    setErrors({});
  }, [editingUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error once user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    
    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 3) {
      tempErrors.name = 'Name must be at least 3 characters long';
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        tempErrors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Structure data to match API expectations
    const payload = {
      ...editingUser, // Preserves ID and other fields if updating
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      website: formData.website,
      company: {
        name: formData.companyName,
      },
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Name Input */}
      <div className="form-group">
        <label className="form-label" htmlFor="name">Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          className="form-input"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <div className="form-error">{errors.name}</div>}
      </div>

      {/* Email Input */}
      <div className="form-group">
        <label className="form-label" htmlFor="email">Email *</label>
        <input
          type="email"
          id="email"
          name="email"
          className="form-input"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <div className="form-error">{errors.email}</div>}
      </div>

      {/* Phone Input */}
      <div className="form-group">
        <label className="form-label" htmlFor="phone">Phone *</label>
        <input
          type="text"
          id="phone"
          name="phone"
          className="form-input"
          value={formData.phone}
          onChange={handleChange}
        />
        {errors.phone && <div className="form-error">{errors.phone}</div>}
      </div>

      {/* Website Input */}
      <div className="form-group">
        <label className="form-label" htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          className="form-input"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      {/* Company Name Input */}
      <div className="form-group">
        <label className="form-label" htmlFor="companyName">Company</label>
        <input
          type="text"
          id="companyName"
          name="companyName"
          className="form-input"
          value={formData.companyName}
          onChange={handleChange}
        />
      </div>

      {/* Form Action Buttons */}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {editingUser ? 'Update User' : 'Create User'}
        </button>
      </div>
    </form>
  );
}