import { Text, View } from "react-native";
import { styles } from "./styles";

import { } from "@expo/vector-icons";

type ErrorScreenProps = {
  title: string;
  message: string;
}

export default function ErrorScreen({ title, message }: ErrorScreenProps) {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  )
}