// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#2563eb",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f2f6ff",
  lightHeading: "#0c1d40",
  lightText: "#475c82",
  lightFieldBorder: "#c2d4f5",
  lightFieldText: "#0c1d40",

  // Dark theme colors
  startDark: false,
  darkBg: "#060e1f",
  darkHeading: "#eff6ff",
  darkText: "#9db3d9",
  darkFieldBorder: "#162c54",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Royal Sapphire workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Built for dependable workflows and crisp collaboration.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
