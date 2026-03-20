import SplashScreen from "@/app/components/splashScreen";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <SplashScreen
      onFinish={() => router.replace("/(auth)/login")}
    />
  );
}
