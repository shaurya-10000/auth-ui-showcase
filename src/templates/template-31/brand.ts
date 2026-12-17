// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#16a34a",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f4fbf6",
  lightHeading: "#0b2b15",
  lightText: "#436b4e",
  lightFieldBorder: "#bce5c8",
  lightFieldText: "#0b2b15",

  // Dark theme colors
  startDark: false,
  darkBg: "#06140b",
  darkHeading: "#f0fdf4",
  darkText: "#9bc4a7",
  darkFieldBorder: "#143d22",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Meadow Green workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Fresh, steady tools built for sustainable growth.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
