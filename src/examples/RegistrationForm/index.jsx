import { useForm, useToggle } from '../../shared/hooks';
import { ExampleContainer } from '../../shared/components';
import './styles.css';

/**
 * 表单验证规则
 */
const validationRules = {
  name: { required: true, label: 'Name' },
  email: { required: true, email: true, label: 'Email' },
  password: { required: true, minLength: 6, label: 'Password' },
};

/**
 * 表单输入组件
 * @param {object} props
 * @param {string} props.id - 输入框 ID
 * @param {string} props.label - 标签文本
 * @param {string} props.type - 输入类型
 * @param {string} props.value - 输入值
 * @param {function} props.onChange - 变更回调
 * @param {boolean} props.hasError - 是否有错误
 * @param {string} props.errorMessage - 错误消息
 * @param {string} props.placeholder - 占位符
 */
const FormInput = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  hasError,
  errorMessage,
  placeholder,
}) => (
  <div className="form-group">
    <label htmlFor={id} className="form-label">
      {label}
    </label>
    <input
      type={type}
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      className={`form-input ${hasError ? 'error' : ''}`}
      placeholder={placeholder}
    />
    {hasError && <div className="error-message">{errorMessage}</div>}
  </div>
);

/**
 * 示例6: 注册表单验证
 * 演示表单验证和自定义 Hook useForm 的使用
 */
const RegistrationForm = () => {
  const { values, errors, hasSubmitted, handleChange, reset, submit } = useForm(
    { name: '', email: '', password: '' },
    validationRules
  );
  const [showPassword, toggleShowPassword] = useToggle(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = submit((formData) => {
      console.log('Form Data:', formData);
      reset();
    });
    if (success) {
      alert('Registration successful!');
    }
  };

  const isFormValid = Object.keys(errors).length === 0;

  return (
    <ExampleContainer title="Registration Form">
      <form onSubmit={handleSubmit} className="registration-form">
        <FormInput
          id="name"
          label="Name"
          value={values.name}
          onChange={handleChange}
          hasError={hasSubmitted && errors.name}
          errorMessage={errors.name}
          placeholder="Enter your name"
        />

        <FormInput
          id="email"
          label="Email"
          type="email"
          value={values.email}
          onChange={handleChange}
          hasError={hasSubmitted && errors.email}
          errorMessage={errors.email}
          placeholder="Enter your email"
        />

        <FormInput
          id="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={values.password}
          onChange={handleChange}
          hasError={hasSubmitted && errors.password}
          errorMessage={errors.password}
          placeholder="Enter your password"
        />

        <div className="form-group password-toggle">
          <label>
            <input
              type="checkbox"
              checked={showPassword}
              onChange={toggleShowPassword}
            />
            Show Password
          </label>
        </div>

        <div className="form-group">
          <button
            type="submit"
            className="form-submit"
            disabled={hasSubmitted && !isFormValid}
          >
            Submit
          </button>
        </div>
      </form>
    </ExampleContainer>
  );
};

export default RegistrationForm;
