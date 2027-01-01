// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#4f46e5",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f5f6ff",
  lightHeading: "#131538",
  lightText: "#4b5180",
  lightFieldBorder: "#c7ccf5",
  lightFieldText: "#131538",

  // Dark theme colors
  startDark: false,
  darkBg: "#08091a",
  darkHeading: "#eef2ff",
  darkText: "#a5abd9",
  darkFieldBorder: "#1e2252",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Electric Indigo workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Sharp, modern workspace built for developer and SaaS teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
