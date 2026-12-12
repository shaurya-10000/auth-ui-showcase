// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#3b82f6",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f1f5f9",
  lightHeading: "#0f172a",
  lightText: "#475569",
  lightFieldBorder: "#cbd5e1",
  lightFieldText: "#0f172a",

  // Dark theme colors
  startDark: false,
  darkBg: "#090d16",
  darkHeading: "#f8fafc",
  darkText: "#94a3b8",
  darkFieldBorder: "#1e293b",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "12",
  inputRadius: "12",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Cobalt Slate workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Built for fast-moving product and engineering teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
