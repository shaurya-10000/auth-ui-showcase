// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#d97706",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#faf7f2",
  lightHeading: "#1c1917",
  lightText: "#57534e",
  lightFieldBorder: "#e7e0d5",
  lightFieldText: "#1c1917",

  // Dark theme colors
  startDark: false,
  darkBg: "#12100e",
  darkHeading: "#fafaf9",
  darkText: "#a8a29e",
  darkFieldBorder: "#292524",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "12",
  inputRadius: "12",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Amber Editorial workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "Don't have an account?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Craft, publish, and manage your stories in one place.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
