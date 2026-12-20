// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#db2777",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#fdf2f8",
  lightHeading: "#2f0b1e",
  lightText: "#73425c",
  lightFieldBorder: "#f5c2dc",
  lightFieldText: "#2f0b1e",

  // Dark theme colors
  startDark: false,
  darkBg: "#170610",
  darkHeading: "#fdf2f8",
  darkText: "#d4a3bc",
  darkFieldBorder: "#45132e",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "16",
  inputRadius: "16",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Berry Quartz workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Playful yet polished tools for modern consumer teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
