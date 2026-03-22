/**
 * 表单验证工具函数
 */

/**
 * 验证邮箱格式
 * @param {string} email - 邮箱地址
 * @returns {boolean} 是否有效
 */
export const isValidEmail = (email) => {
  const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  return emailPattern.test(email);
};

/**
 * 验证密码强度
 * @param {string} password - 密码
 * @param {number} minLength - 最小长度，默认为 6
 * @returns {object} 验证结果 { isValid: boolean, message: string }
 */
export const validatePassword = (password, minLength = 6) => {
  if (!password) {
    return { isValid: false, message: 'Password is required.' };
  }
  if (password.length < minLength) {
    return { 
      isValid: false, 
      message: `Password must be at least ${minLength} characters long.` 
    };
  }
  return { isValid: true, message: '' };
};

/**
 * 验证必填字段
 * @param {string} value - 字段值
 * @param {string} fieldName - 字段名称
 * @returns {object} 验证结果 { isValid: boolean, message: string }
 */
export const validateRequired = (value, fieldName) => {
  if (!value || !value.trim()) {
    return { isValid: false, message: `${fieldName} is required.` };
  }
  return { isValid: true, message: '' };
};

/**
 * 验证表单数据
 * @param {object} formData - 表单数据
 * @param {object} rules - 验证规则
 * @returns {object} 验证结果 { isValid: boolean, errors: object }
 */
export const validateForm = (formData, rules) => {
  const errors = {};
  let isValid = true;

  for (const [field, rule] of Object.entries(rules)) {
    const value = formData[field];
    let fieldValid = true;
    let fieldMessage = '';

    if (rule.required) {
      const result = validateRequired(value, rule.label || field);
      if (!result.isValid) {
        fieldValid = false;
        fieldMessage = result.message;
      }
    }

    if (fieldValid && rule.email && value) {
      if (!isValidEmail(value)) {
        fieldValid = false;
        fieldMessage = 'Please enter a valid email address.';
      }
    }

    if (fieldValid && rule.minLength && value) {
      const result = validatePassword(value, rule.minLength);
      if (!result.isValid) {
        fieldValid = false;
        fieldMessage = result.message;
      }
    }

    if (!fieldValid) {
      errors[field] = fieldMessage;
      isValid = false;
    }
  }

  return { isValid, errors };
};
