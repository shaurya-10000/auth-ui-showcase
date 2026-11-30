// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#18181b",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "600",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#fafafa",
  lightHeading: "#09090b",
  lightText: "#52525b",
  lightFieldBorder: "#e4e4e7",
  lightFieldText: "#09090b",

  // Dark theme colors
  startDark: false,
  darkBg: "#09090b",
  darkHeading: "#fafafa",
  darkText: "#a1a1aa",
  darkFieldBorder: "#27272a",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  darkButtonText: "#09090b",
  buttonRadius: "12",
  inputRadius: "12",

  loginTitle: "Sign in",
  loginSubtitle: "Clean, high-contrast sign-in with zero visual noise.",
  loginSubmit: "Continue",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Set up your account with crisp monochrome precision.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
