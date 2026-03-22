// 表单验证工具函数
export const validateEmail = (email) => {
  const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  return emailPattern.test(email);
};

export const validatePassword = (password, minLength = 6) => {
  return password && password.length >= minLength;
};

export const validateRequired = (value) => {
  return value && value.trim() !== '';
};

export const validateForm = (formData, rules) => {
  const errors = {};
  let isValid = true;

  Object.keys(rules).forEach((field) => {
    const fieldRules = rules[field];
    const value = formData[field] || '';

    if (fieldRules.required && !validateRequired(value)) {
      errors[field] = fieldRules.requiredMessage || `${field} is required.`;
      isValid = false;
    } else if (fieldRules.email && !validateEmail(value)) {
      errors[field] = fieldRules.emailMessage || 'Please enter a valid email address.';
      isValid = false;
    } else if (fieldRules.minLength && value.length < fieldRules.minLength) {
      errors[field] = fieldRules.minLengthMessage || `Minimum ${fieldRules.minLength} characters required.`;
      isValid = false;
    }
  });

  return { isValid, errors };
};
