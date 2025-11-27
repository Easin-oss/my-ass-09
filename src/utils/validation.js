export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePassword = (password) => {
  const errors = [];
  if (password.length < 6) {
    errors.push("Password must be at least 6 characters");
  }
  // You can add more rules here (e.g., requires number, uppercase)
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// FIX: Added the missing name validator
export const validateName = (name) => {
  return name && name.trim().length >= 2;
};