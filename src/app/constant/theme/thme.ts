export const theme = {
  colors: {
    brand: {
      primary: "#2EC4B6",
      primaryDark: "#1FA7A1",
      primaryLight: "#E6F7F6",
      secondary: "#FFD54F",
      secondaryDark: "#FFC107",
    },

    surfaces: {
      background: "#F5F7FA",
      surface: "#FFFFFF",
    },

    text: {
      primary: "#333333",
      secondary: "#9E9E9E",
      inverse: "#FFFFFF",
    },

    status: {
      success: "#4CAF50",
      error: "#F44336",
      warning: "#FF9800",
    },

    border: "#E8EDF2",
  },

  gradients: {
    primary: ["#2EC4B6", "#A8E6CF"],
    background: ["#E6F7F6", "#FFFFFF"],
  },

  radius: {
    sm: 6,
    md: 12,
    lg: 20,
    xl: 30,
  },

  shadows: {
    sm: {
      shadowColor: "#000",
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: "#000",
      shadowOpacity: 0.08,
      shadowRadius: 10,
      elevation: 4,
    },
    lg: {
      shadowColor: "#000",
      shadowOpacity: 0.12,
      shadowRadius: 25,
      elevation: 8,
    },
  },

  fonts: {
    regular: "Roboto_400Regular",
    medium: "Roboto_500Medium",
    semibold: "Roboto_600Semibold",
    bold: "Roboto_700Bold",
  },
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
  },
} as const

export type ThemeType = typeof theme
