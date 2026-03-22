/**
 * 格式化工具函数
 */

/**
 * 格式化日期为本地字符串
 * @param {string} dateString - 日期字符串
 * @param {string} locale - 地区设置，默认为 'zh-CN'
 * @returns {string} 格式化后的日期字符串
 */
export const formatDate = (dateString, locale = 'zh-CN') => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString(locale, options);
};

/**
 * 获取今天的日期字符串 (YYYY-MM-DD 格式)
 * @returns {string} 今天的日期字符串
 */
export const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * 格式化数字，添加千位分隔符
 * @param {number} num - 要格式化的数字
 * @returns {string} 格式化后的字符串
 */
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
