exports.sendVerificationEmail = async (to, token) => {
  const verificationUrl = `http://localhost:8000/api/auth/verify-email?token=${token}`;

  console.log("📧 Verification email to:", to);
  console.log("🔗 Verify your email by visiting this URL:");
  console.log(verificationUrl);
};
