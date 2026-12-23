// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#c2410c",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#fdf6f0",
  lightHeading: "#2c160c",
  lightText: "#6e4b3a",
  lightFieldBorder: "#f0d0be",
  lightFieldText: "#2c160c",

  // Dark theme colors
  startDark: false,
  darkBg: "#170b06",
  darkHeading: "#fff5f0",
  darkText: "#d1b0a1",
  darkFieldBorder: "#452315",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "12",
  inputRadius: "12",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Terracotta Clay workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Earthy, warm workspace built for thoughtful makers.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
