import { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import { theme } from "@/app/constant/theme/thme";

type NoInternetScreenProps = {
  onRetry?: () => void;
};

export default function NoInternetScreen({ onRetry }: NoInternetScreenProps) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.12,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <LinearGradient
      colors={["#082e2b", theme.colors.brand.primaryDark, theme.colors.brand.primary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.iconWrapper,
            {
              opacity: fadeAnim,
              transform: [{ scale: pulseAnim }, { translateY: slideAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={["rgba(255,255,255,0.12)", "rgba(255,255,255,0.04)"]}
            style={styles.iconBackground}
          >
            <Image
              source={require("@/app/assets/network_off.svg")}
              style={styles.icon}
              contentFit="contain"
            />
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={[
            styles.textBlock,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.title}>Sem conexão</Text>
          <Text style={styles.subtitle}>
            Parece que você está offline. Verifique sua conexão com a internet e
            tente novamente.
          </Text>
        </Animated.View>

        {onRetry && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <TouchableOpacity
              style={styles.button}
              onPress={onRetry}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={[theme.colors.brand.primary, theme.colors.brand.primaryDark]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Tentar novamente</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        )}

        <Animated.View style={[styles.dotsRow, { opacity: fadeAnim }]}>
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={[styles.dot, i === 1 && styles.dotActive]}
            />
          ))}
        </Animated.View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    gap: 28,
  },
  iconWrapper: {
    marginBottom: 8,
  },
  iconBackground: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  icon: {
    width: 72,
    height: 72,
  },
  textBlock: {
    alignItems: "center",
    gap: 10,
  },
  title: {
    fontFamily: theme.fonts.bold,
    fontSize: 26,
    color: "#FFFFFF",
    letterSpacing: 0.4,
  },
  subtitle: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.md,
    color: "rgba(255,255,255,0.6)",
    textAlign: "center",
    lineHeight: 24,
  },
  button: {
    borderRadius: theme.radius.xl,
    overflow: "hidden",
    ...theme.shadows.md,
  },
  buttonGradient: {
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: theme.radius.xl,
  },
  buttonText: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.fontSizes.md,
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  dotsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  dotActive: {
    backgroundColor: theme.colors.brand.primary,
    width: 24,
  },
});
