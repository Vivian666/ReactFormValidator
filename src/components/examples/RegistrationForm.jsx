import React, { useState, useEffect } from 'react';
import ExampleWrapper from '../shared/ExampleWrapper';
import useForm from '../../hooks/useForm';

const RegistrationForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const validationRules = {
    name: {
      required: true,
      requiredMessage: 'Name is required.'
    },
    email: {
      required: true,
      pattern: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
      patternMessage: 'Please enter a valid email address.'
    },
    password: {
      required: true,
      minLength: 6,
      minLengthMessage: 'Password must be at least 6 characters long.'
    }
  };

  const {
    formData,
    errors,
    hasSubmitted,
    handleChange,
    handleSubmit,
    resetForm
  } = useForm({ name: '', email: '', password: '' }, validationRules);

  useEffect(() => {
    const isValid = Object.keys(errors).length === 0;
    setIsFormValid(isValid);
  }, [errors]);

  const onSubmitSuccess = (data) => {
    console.log('Form Data:', data);
    resetForm();
  };

  return (
    <ExampleWrapper>
      <div className="form-container">
        <h2 className="form-title">Registration Form</h2>
        <form onSubmit={(e) => handleSubmit(e, onSubmitSuccess)} className="form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`form-input ${hasSubmitted && errors.name ? 'error' : ''}`}
              placeholder="Enter your name"
            />
            {hasSubmitted && errors.name && <div className="error-message">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${hasSubmitted && errors.email ? 'error' : ''}`}
              placeholder="Enter your email"
            />
            {hasSubmitted && errors.email && <div className="error-message">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`form-input ${hasSubmitted && errors.password ? 'error' : ''}`}
              placeholder="Enter your password"
            />
            {hasSubmitted && errors.password && <div className="error-message">{errors.password}</div>}
          </div>

          <div className="form-group password-toggle">
            <label>
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              Show Password
            </label>
          </div>

          <div className="form-group">
            <button type="submit" className="form-submit" disabled={!isFormValid && hasSubmitted}>
              Submit
            </button>
          </div>
        </form>
      </div>
    </ExampleWrapper>
  );
};

export default RegistrationForm;
