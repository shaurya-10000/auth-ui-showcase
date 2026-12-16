// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#0891b2",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f0fdfa",
  lightHeading: "#083344",
  lightText: "#3b6978",
  lightFieldBorder: "#a5f3fc",
  lightFieldText: "#083344",

  // Dark theme colors
  startDark: false,
  darkBg: "#04151a",
  darkHeading: "#ecfeff",
  darkText: "#94c2cf",
  darkFieldBorder: "#133f4d",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Arctic Cyan workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Crisp, modern workspace engineered for clarity.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
