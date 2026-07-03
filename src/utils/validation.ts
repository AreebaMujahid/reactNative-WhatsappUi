export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);
