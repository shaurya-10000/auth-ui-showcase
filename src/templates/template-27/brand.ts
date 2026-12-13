// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#4f46e5",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f3f4ff",
  lightHeading: "#131638",
  lightText: "#4b517a",
  lightFieldBorder: "#c7d2fe",
  lightFieldText: "#131638",

  // Dark theme colors
  startDark: false,
  darkBg: "#080a1c",
  darkHeading: "#eef2ff",
  darkText: "#a5b0d9",
  darkFieldBorder: "#1e2554",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Midnight Indigo workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Deep focus tools built for modern software teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
