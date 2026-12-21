// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#b45309",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#faf6f0",
  lightHeading: "#291c10",
  lightText: "#6b5540",
  lightFieldBorder: "#e8d5c1",
  lightFieldText: "#291c10",

  // Dark theme colors
  startDark: false,
  darkBg: "#140e08",
  darkHeading: "#faf3eb",
  darkText: "#ccb6a1",
  darkFieldBorder: "#3d2b1a",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "12",
  inputRadius: "12",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Bronze Espresso workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Warm, grounded workspace crafted for boutique studios.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
