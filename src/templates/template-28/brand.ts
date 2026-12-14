// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#c026d3",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#fdf4ff",
  lightHeading: "#2a0933",
  lightText: "#6e427a",
  lightFieldBorder: "#f0abfc",
  lightFieldText: "#2a0933",

  // Dark theme colors
  startDark: false,
  darkBg: "#16061c",
  darkHeading: "#fdf4ff",
  darkText: "#cfa6db",
  darkFieldBorder: "#451354",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "16",
  inputRadius: "16",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Orchid Dusk workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Expressive tools crafted for modern design teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
