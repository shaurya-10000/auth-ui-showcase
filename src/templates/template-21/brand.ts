// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#e11d48",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#fff5f7",
  lightHeading: "#270a14",
  lightText: "#6b3748",
  lightFieldBorder: "#f5c2ce",
  lightFieldText: "#270a14",

  // Dark theme colors
  startDark: false,
  darkBg: "#17070d",
  darkHeading: "#fff1f4",
  darkText: "#c99aa8",
  darkFieldBorder: "#3f1423",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "16",
  inputRadius: "16",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Crimson Velvet workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Step into a bold, expressive studio environment.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
