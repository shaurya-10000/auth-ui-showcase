// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#475569",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f8fafc",
  lightHeading: "#0f172a",
  lightText: "#475569",
  lightFieldBorder: "#cbd5e1",
  lightFieldText: "#0f172a",

  // Dark theme colors
  startDark: false,
  darkBg: "#0b0f14",
  darkHeading: "#f1f5f9",
  darkText: "#94a3b8",
  darkFieldBorder: "#1e293b",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "10",
  inputRadius: "10",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Obsidian Steel workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Crisp, monochrome precision built for focused teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
