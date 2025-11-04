export function validateEmail(str) {
  const emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{1,}$/gi;
  return emailPattern.test(str);
}