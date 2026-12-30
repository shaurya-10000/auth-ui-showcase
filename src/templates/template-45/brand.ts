// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#0e7490",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f0f9fc",
  lightHeading: "#08303d",
  lightText: "#3c6878",
  lightFieldBorder: "#bae0eb",
  lightFieldText: "#08303d",

  // Dark theme colors
  startDark: false,
  darkBg: "#04131a",
  darkHeading: "#ecfeff",
  darkText: "#93bfd0",
  darkFieldBorder: "#103a4d",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Pacific Tide workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Steady, low-glare workspace built for maritime and ops teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
