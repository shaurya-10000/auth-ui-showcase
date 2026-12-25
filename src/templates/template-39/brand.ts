// Brand settings. Edit these values to change the text, links and colors of this template.
export const brand = {
  name: "",
  logoUrl: "",
  accent: "#7e22ce",

  // Typography. Sizes are in px. fontFamily is a Google Font name, or "Default" for the system font.
  fontFamily: "Default",
  headingWeight: "700",
  textSize: "14",
  headingSize: "30",

  // Light theme colors
  lightBg: "#f9f5ff",
  lightHeading: "#220d38",
  lightText: "#5f437d",
  lightFieldBorder: "#e2ccf7",
  lightFieldText: "#220d38",

  // Dark theme colors
  startDark: false,
  darkBg: "#11071c",
  darkHeading: "#faf5ff",
  darkText: "#c5a9e3",
  darkFieldBorder: "#351654",
  darkFieldText: "#ffffff",

  // Buttons and inputs
  buttonText: "#ffffff",
  buttonRadius: "14",
  inputRadius: "14",

  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your Velvet Plum workspace.",
  loginSubmit: "Sign in",
  signupPrompt: "New here?",
  signupLink: "Create account",
  signupTitle: "Create account",
  signupSubtitle: "Distinctive, calm workspace built for modern editorial teams.",
  signupSubmit: "Create account",
  signinPrompt: "Already have an account?",
  signinLink: "Sign in",
  showRemember: true,
};

export type Brand = typeof brand;
