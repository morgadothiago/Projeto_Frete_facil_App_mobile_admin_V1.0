import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

type BackButtonProps = {
  onPress: () => void;
  style?: ViewStyle;
};

export default function BackButton({ onPress, style }: BackButtonProps) {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.arrow}>←</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  arrow: {
    fontSize: 24,
    color: "#FFFFFF",
  },
});
