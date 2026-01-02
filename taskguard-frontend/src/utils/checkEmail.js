export const isEmailValid = (email) => {
  if (email.includes("@") && email.includes(".")) {
    if (email.length > 5) {
      return true;
    }
  }
  return false;
};