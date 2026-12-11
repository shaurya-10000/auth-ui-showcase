// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#059669",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f2fbf7",
  lightHeading: "#062c21",
  lightText: "#3f6b5d",
  lightFieldBorder: "#bce3d4",
  lightFieldText: "#062c21",

  // Dark theme colors
  startDark: false,
  darkBg: "#061510",
  darkHeading: "#ecfdf5",
  darkText: "#97c2b3",
  darkFieldBorder: "#133d2f",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Emerald Ledger workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Precision financial tools with calm emerald clarity.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
