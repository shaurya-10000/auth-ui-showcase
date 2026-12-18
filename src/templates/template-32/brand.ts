// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#be123c",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#fff5f7",
  lightHeading: "#2c0b16",
  lightText: "#6e404e",
  lightFieldBorder: "#f5c2cf",
  lightFieldText: "#2c0b16",

  // Dark theme colors
  startDark: false,
  darkBg: "#17070c",
  darkHeading: "#fff1f2",
  darkText: "#d1a3b1",
  darkFieldBorder: "#451424",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Ruby Wine workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Refined, expressive workspace built for creative leads.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
