/**
 * Format a consistent API response
 */
const formatResponse = (success, data = null, message = null) => {
  const response = { success };
  if (data) response.data = data;
  if (message) response.message = message;
  return response;
};

/**
 * Format date for display
 */
const formatDate = (date = new Date()) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

module.exports = { formatResponse, formatDate };
