import { useAuth } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { AppState, AppStateStatus } from "react-native";
import { createMMKV } from "react-native-mmkv";

const storage = createMMKV({
  id: "inactivity-store",
});

export const UserInactivityProvider = ({ children }: any) => {
  const appState = useRef(AppState.currentState);
  const router = useRouter();
  const { isSignedIn } = useAuth();

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange,
    );

    return () => {
      subscription.remove();
    };
  }, []);

  const handleAppStateChange = async (nextAppState: AppStateStatus) => {
    console.log(nextAppState);

    if (nextAppState === "background") {
      recordStartTime();
    } else if (nextAppState === "active" && appState.current === "background") {
      const elapsed = Date.now() - (storage.getNumber("startTime") || 0);
      // console.log(elapsed, "the time");
      if (elapsed > 3000 && isSignedIn) {
        console.log("APP STATE ELAPSED: ", elapsed);
        router.replace("/(authenticated)/(modals)/lock");
      }
    }
    appState.current = nextAppState;
  };

  const recordStartTime = () => {
    console.log("RECORDING HAS STARTED");
    storage.set("startTime", Date.now());
  };
  return children;
};
