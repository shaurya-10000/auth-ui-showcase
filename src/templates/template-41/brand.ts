// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#e11d48",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#fff1f2",
  lightHeading: "#2c0a14",
  lightText: "#73404f",
  lightFieldBorder: "#fecdd3",
  lightFieldText: "#2c0a14",

  // Dark theme colors
  startDark: false,
  darkBg: "#17050a",
  darkHeading: "#fff1f2",
  darkText: "#d9a7b5",
  darkFieldBorder: "#4c1222",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Crimson Velvet workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Bold, expressive workspace built for creative product teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
