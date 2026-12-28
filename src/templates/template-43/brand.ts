// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#d946ef",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#fdf4ff",
  lightHeading: "#2e0736",
  lightText: "#73427d",
  lightFieldBorder: "#f5d0fe",
  lightFieldText: "#2e0736",

  // Dark theme colors
  startDark: false,
  darkBg: "#17041c",
  darkHeading: "#fdf4ff",
  darkText: "#d8a8e3",
  darkFieldBorder: "#4a1257",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "16",
  inputRadius: "16",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Orchid Glow workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Vibrant, modern workspace built for design-forward teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
