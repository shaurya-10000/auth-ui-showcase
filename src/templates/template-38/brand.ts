// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#0d9488",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f2fbfa",
  lightHeading: "#0c2d2b",
  lightText: "#406b67",
  lightFieldBorder: "#b8e3de",
  lightFieldText: "#0c2d2b",

  // Dark theme colors
  startDark: false,
  darkBg: "#061615",
  darkHeading: "#f0fdfa",
  darkText: "#97c7c2",
  darkFieldBorder: "#14423e",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Deep Lagoon workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Balanced, serene workspace built for modern healthcare and wellness teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
