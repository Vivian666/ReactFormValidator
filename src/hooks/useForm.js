import { useState, useCallback, useRef } from 'react';

const useForm = (initialValues = {}, validationRules = {}) => {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  
  const validationRulesRef = useRef(validationRules);

  const validateForm = useCallback((data = formData) => {
    const newErrors = {};
    let isValid = true;
    const rules = validationRulesRef.current;

    Object.keys(rules).forEach(field => {
      const fieldRules = rules[field];
      const value = data[field] || '';

      if (fieldRules.required && (!value || value.trim() === '')) {
        newErrors[field] = fieldRules.requiredMessage || `${field} is required.`;
        isValid = false;
      } else if (fieldRules.pattern && !fieldRules.pattern.test(value)) {
        newErrors[field] = fieldRules.patternMessage || `Invalid ${field} format.`;
        isValid = false;
      } else if (fieldRules.minLength && value.length < fieldRules.minLength) {
        newErrors[field] = fieldRules.minLengthMessage || `Minimum ${fieldRules.minLength} characters required.`;
        isValid = false;
      }
    });

    setErrors(prevErrors => {
      if (JSON.stringify(prevErrors) === JSON.stringify(newErrors)) {
        return prevErrors;
      }
      return newErrors;
    });
    
    return isValid;
  }, [formData]);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    
    const newFormData = {
      ...formData,
      [name]: fieldValue
    };
    
    setFormData(newFormData);
    
    if (hasSubmitted) {
      validateForm(newFormData);
    }
  }, [formData, hasSubmitted, validateForm]);

  const resetForm = useCallback(() => {
    setFormData(initialValues);
    setErrors({});
    setHasSubmitted(false);
  }, [initialValues]);

  const handleSubmit = useCallback((e, onSuccess) => {
    e.preventDefault();
    setHasSubmitted(true);
    
    const isValid = validateForm();
    if (isValid && onSuccess) {
      onSuccess(formData);
    }
  }, [validateForm, formData]);

  return {
    formData,
    errors,
    hasSubmitted,
    handleChange,
    handleSubmit,
    resetForm,
    setFormData
  };
};

export default useForm;
