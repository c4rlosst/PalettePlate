/**
 * What to tell someone whose sign-in was refused. A wrong email and a wrong
 * password share one message, so nobody can learn which emails have accounts.
 */
export function signInMessage(error: { status: number; code?: string }) {
  if (error.status === 429)
    return "Too many tries. Wait a minute, then try again.";
  // The server only says this after the password has been checked.
  if (error.code === "EMAIL_NOT_VERIFIED")
    return "Verify your email first. Choose “Verify your email” below.";
  if (error.status === 400 || error.status === 401)
    return "Wrong email or password. Try again, or use “Forgot password?”.";
  return "Something went wrong on our side, so we could not sign you in. Try again in a moment.";
}
