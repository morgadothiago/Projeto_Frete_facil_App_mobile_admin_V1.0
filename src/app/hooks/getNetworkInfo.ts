import NetInfo from "@react-native-community/netinfo";
import { useEffect, useRef, useState } from "react";

export function useNetwork() {
  const [isOffline, setIsOffline] = useState(false);
  const wasOffline = useRef(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const offline =
        state.isConnected === false || state.isInternetReachable === false;

      if (offline !== wasOffline.current) {
        wasOffline.current = offline;
        setIsOffline(offline);
      }
    });

    return () => unsubscribe();
  }, []);

  return { isOffline };
}
