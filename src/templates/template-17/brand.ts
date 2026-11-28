// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#6366f1",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f6f8fc",
  lightHeading: "#0f172a",
  lightText: "#475569",
  lightFieldBorder: "#e2e8f0",
  lightFieldText: "#0f172a",

  // Dark theme colors
  startDark: false,
  darkBg: "#090c16",
  darkHeading: "#f1f5f9",
  darkText: "#94a3b8",
  darkFieldBorder: "#1e293b",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "16",
  inputRadius: "16",

  loginTitle: "Welcome back",
  loginSubtitle: "Smooth, modern access with responsive motion.",
  loginSubmit: "Sign in",
  signupPrompt: "Don't have an account?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Get started in seconds with a clean workspace.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
