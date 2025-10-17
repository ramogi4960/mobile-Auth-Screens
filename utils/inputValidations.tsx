export function EmailValidation(email: string): boolean {
    if (!email) return false;
    const trimmed = email.trim();
    // simple, pragmatic regex that covers common valid addresses
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(trimmed);
};

export function PasswordValidation(password: string): boolean {
    return password.length >= 6;
}