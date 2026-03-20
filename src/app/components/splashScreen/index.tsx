import { theme } from "@/app/constant/theme/thme";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, Text, View } from "react-native";

import { Image } from "expo-image";

const { width } = Dimensions.get("window");

type SplashScreenProps = {
  onFinish: () => void;
};

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const logoScale = useRef(new Animated.Value(0)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textSlide = useRef(new Animated.Value(20)).current;
  const barWidth = useRef(new Animated.Value(0)).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;


  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(textSlide, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(barWidth, {
        toValue: width * 0.55,
        duration: 1400,
        useNativeDriver: false,
      }),
      Animated.timing(screenOpacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => onFinish());
  }, []);

  return (
    <Animated.View style={[styles.wrapper, { opacity: screenOpacity }]}>
      <LinearGradient
        colors={[theme.colors.brand.primary, theme.colors.brand.primaryDark, "#0a3d36"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.center}>
          <Animated.View
            style={[
              styles.logoRing,
              {
                opacity: logoOpacity,
                transform: [{ scale: logoScale }],
              },
            ]}
          >
            <LinearGradient
              colors={["rgba(255,255,255,0.0)", "rgba(255,255,255,0.00)"]}

            >
              <Image
                source={require("@/app/assets/logo.png")}
                style={styles.logo}

              />
            </LinearGradient>
          </Animated.View>

          <Animated.View
            style={{
              opacity: textOpacity,
              transform: [{ translateY: textSlide }],
              alignItems: "center",
              gap: 6,
            }}
          >
            <Text style={styles.brand}>FreteFácil</Text>
            <Text style={styles.tagline}>Gestão de entregas simplificada</Text>
          </Animated.View>
        </View>

        <View style={styles.barContainer}>
          <View style={styles.barTrack}>
            <Animated.View style={[styles.barFill, { width: barWidth }]} />
          </View>
          <Text style={styles.loadingText}>Carregando...</Text>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: "space-between",
    paddingBottom: 72,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
  },
  logoRing: {
    width: 130,
    height: 130,

    justifyContent: "center",
    alignItems: "center",
  },
  logoInner: {
    width: 200,
    height: 200,

    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 200,
    height: 200,
  },
  brand: {
    fontFamily: theme.fonts.bold,
    fontSize: 34,
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  tagline: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.sm,
    color: "rgba(255,255,255,0.6)",
    letterSpacing: 0.3,
  },
  barContainer: {
    alignItems: "center",
    gap: 12,
  },
  barTrack: {
    width: width * 0.55,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.15)",
    overflow: "hidden",
  },
  barFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: "#FFFFFF",
  },
  loadingText: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.fontSizes.xs,
    color: "rgba(255,255,255,0.5)",
    letterSpacing: 0.5,
  },
});
