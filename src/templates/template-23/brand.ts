// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#7c3aed",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f6f3ff",
  lightHeading: "#1e1035",
  lightText: "#5b4b75",
  lightFieldBorder: "#ddd6fe",
  lightFieldText: "#1e1035",

  // Dark theme colors
  startDark: false,
  darkBg: "#0d0818",
  darkHeading: "#f5f3ff",
  darkText: "#b8add1",
  darkFieldBorder: "#2e1d52",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "16",
  inputRadius: "16",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Electric Violet workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Launch faster in a vibrant, high-focus studio.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
