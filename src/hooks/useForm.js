import { useState, useCallback } from 'react';
import { validateForm } from '../utils/validationUtils';

export const useForm = (initialValues, validationRules) => {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const validate = useCallback(() => {
    const { errors: newErrors, isValid } = validateForm(formData, validationRules);
    setErrors(newErrors);
    setIsFormValid(isValid);
    return isValid;
  }, [formData, validationRules]);

  const handleSubmit = (callback) => (e) => {
    e.preventDefault();
    setHasSubmitted(true);
    const isValid = validate();
    if (isValid) {
      callback(formData);
    }
  };

  const resetForm = () => {
    setFormData(initialValues);
    setErrors({});
    setHasSubmitted(false);
    setIsFormValid(false);
  };

  return {
    formData,
    errors,
    isFormValid,
    hasSubmitted,
    handleChange,
    validate,
    handleSubmit,
    resetForm,
    setFormData,
  };
};
