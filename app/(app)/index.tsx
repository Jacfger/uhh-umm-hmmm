import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import {
  KeyboardAwareScrollView,
  KeyboardProvider,
} from "react-native-keyboard-controller";

export default function TabTwoScreen() {
  const router = useRouter();
  return (
    <KeyboardProvider>
      <View style={styles.body}>
        <Button
          title="WTF"
          onPress={() => {
            router.push("/modal");
          }}
        ></Button>
        <KeyboardAwareScrollView extraKeyboardSpace={100}>
          <View style={styles.view1}>
            <TextInput
              style={{
                backgroundColor: "white",
                width: 500,
                height: 15,
                padding: 10,
                borderRadius: 5,
              }}
            />
          </View>
          <View style={styles.view2}>
            <TextInput
              style={{
                backgroundColor: "white",
                width: 500,
                height: 15,
                padding: 10,
                borderRadius: 5,
              }}
            />
          </View>
          <View style={styles.view3}>
            <TextInput
              style={{
                backgroundColor: "white",
                width: 500,
                height: 15,
                padding: 10,
                borderRadius: 5,
              }}
            />
          </View>
          <View style={styles.view4}>
            <TextInput
              style={{
                backgroundColor: "white",
                width: 500,
                height: 15,
                padding: 10,
                borderRadius: 5,
              }}
            />
          </View>
          <View style={styles.view5}>
            <TextInput
              style={{
                backgroundColor: "white",
                width: 500,
                height: 15,
                padding: 10,
                borderRadius: 5,
              }}
            />
          </View>
          <View style={styles.view6}>
            <TextInput
              style={{
                backgroundColor: "white",
                width: 500,
                height: 15,
                padding: 10,
                borderRadius: 5,
              }}
            />
          </View>
        </KeyboardAwareScrollView>
      </View>
    </KeyboardProvider>
  );
}

const styles = StyleSheet.create({
  body: {
    padding: 100,
  },
  view1: {
    backgroundColor: "red",
    width: "100%",
    height: 500,
    justifyContent: "center",
    alignItems: "center",
  },
  view2: {
    backgroundColor: "blue",
    width: "100%",
    height: 500,
    justifyContent: "center",
    alignItems: "center",
  },
  view3: {
    backgroundColor: "green",
    width: "100%",
    height: 500,
    justifyContent: "center",
    alignItems: "center",
  },
  view4: {
    backgroundColor: "red",
    width: "100%",
    height: 500,
    justifyContent: "center",
    alignItems: "center",
  },
  view5: {
    backgroundColor: "blue",
    width: "100%",
    height: 500,
    justifyContent: "center",
    alignItems: "center",
  },
  view6: {
    backgroundColor: "green",
    width: "100%",
    height: 500,
    justifyContent: "center",
    alignItems: "center",
  },
});
