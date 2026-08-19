import { Text, View, StyleSheet } from "react-native";
import FontAwesome, { Ionicons } from '@react-native-vector-icons/ionicons';
export default function Index() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="rocket"
        size={100}
      />
      <Text>Espadas</Text>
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