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
  lightBg: "#fffbeb",
  lightHeading: "#2c1a05",
  lightText: "#735629",
  lightFieldBorder: "#fde68a",
  lightFieldText: "#2c1a05",

  // Dark theme colors
  startDark: false,
  darkBg: "#140d03",
  darkHeading: "#fffbeb",
  darkText: "#d9be8b",
  darkFieldBorder: "#452e0d",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "12",
  inputRadius: "12",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Golden Ochre workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Warm, luminous workspace built for high-trust teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
