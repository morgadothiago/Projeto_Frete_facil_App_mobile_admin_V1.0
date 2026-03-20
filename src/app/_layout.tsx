import NoInternetScreen from "@/app/components/ErroScreens";
import AppSplashScreen from "@/app/components/ErroScreens/SplashScreen";
import NetInfo from "@react-native-community/netinfo";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { StatusBar, StyleSheet, View } from "react-native";

type NetworkState = "checking" | "connected" | "offline";

export default function RootLayout() {
  const [networkState, setNetworkState] = useState<NetworkState>("checking");

  useEffect(() => {
    NetInfo.fetch().then((state) => {
      setNetworkState(state.isConnected ? "connected" : "offline");
    });

    const unsubscribe = NetInfo.addEventListener((state) => {
      setNetworkState(state.isConnected ? "connected" : "offline");
    });

    return () => unsubscribe();
  }, []);

  const handleRetry = () => {
    setNetworkState("checking");
    NetInfo.fetch().then((state) => {
      setNetworkState(state.isConnected ? "connected" : "offline");
    });
  };

  if (networkState === "checking") {
    return (
      <>
        <StatusBar hidden />
        <AppSplashScreen />
      </>
    );
  }

  if (networkState === "offline") {
    return (
      <>
        <StatusBar hidden />
        <NoInternetScreen onRetry={handleRetry} />
      </>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar hidden />
      <Stack screenOptions={{ headerShown: false }} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
