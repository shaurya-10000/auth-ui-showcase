// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#ea580c",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#fff7ed",
  lightHeading: "#2c1104",
  lightText: "#7a4a33",
  lightFieldBorder: "#fed7aa",
  lightFieldText: "#2c1104",

  // Dark theme colors
  startDark: false,
  darkBg: "#170902",
  darkHeading: "#fff7ed",
  darkText: "#deb49b",
  darkFieldBorder: "#4d200a",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Sunset Amber workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Energetic, warm workspace built for fast-moving product teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
