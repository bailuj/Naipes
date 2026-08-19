import { Text, View, StyleSheet } from "react-native";
import FontAwesome, { Ionicons } from '@react-native-vector-icons/ionicons';
export default function Index() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="flash"
        size={100}
        color="#FF0000"
      />
      <Text>Ouros</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});