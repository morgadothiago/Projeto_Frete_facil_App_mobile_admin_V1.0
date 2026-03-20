import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { theme } from "@/app/constant/theme/thme";

type AuthFooterProps = {
  text: string;
  linkLabel: string;
  onPress: () => void;
};

export default function AuthFooter({ text, linkLabel, onPress }: AuthFooterProps) {
  return (
    <View style={styles.footer}>
      <Text style={styles.text}>{text}</Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.link}>{linkLabel}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 32,
    gap: 8,
  },
  text: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.md,
    color: "rgba(255,255,255,0.8)",
  },
  link: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.fontSizes.md,
    color: "#FFFFFF",
  },
});
