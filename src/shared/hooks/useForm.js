import { useState, useCallback, useEffect } from 'react';
import { validateForm } from '../utils/validators';

/**
 * 表单管理的自定义 Hook
 * @param {object} initialValues - 表单初始值
 * @param {object} validationRules - 验证规则
 * @returns {object} 表单状态和操作方法
 */
export const useForm = (initialValues = {}, validationRules = {}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // 实时验证函数
  const validateCurrentForm = useCallback(() => {
    if (Object.keys(validationRules).length === 0) {
      return { isValid: true, errors: {} };
    }
    return validateForm(values, validationRules);
  }, [values, validationRules]);

  // 当表单值变化时，如果已经提交过，则实时更新错误信息
  useEffect(() => {
    if (hasSubmitted) {
      const { errors: validationErrors } = validateCurrentForm();
      setErrors(validationErrors);
    }
  }, [values, hasSubmitted, validateCurrentForm]);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }, []);

  const setValue = useCallback((name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const validate = useCallback(() => {
    return validateCurrentForm();
  }, [validateCurrentForm]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setHasSubmitted(false);
  }, [initialValues]);

  const submit = useCallback((onSubmit) => {
    setHasSubmitted(true);
    const { isValid: formIsValid, errors: validationErrors } = validateCurrentForm();
    setErrors(validationErrors);
    
    if (formIsValid && onSubmit) {
      onSubmit(values);
      return true;
    }
    return false;
  }, [values, validateCurrentForm]);

  const { isValid } = validateCurrentForm();

  return {
    values,
    errors,
    hasSubmitted,
    isValid,
    handleChange,
    setValue,
    setValues,
    setErrors,
    validate,
    reset,
    submit,
  };
};
