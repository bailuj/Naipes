import { Text, View, StyleSheet } from "react-native";
import FontAwesome, { Ionicons } from '@react-native-vector-icons/ionicons';
export default function Index() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="diamond"
        size={100}
        color="#808080"
      />
      <Text><b>Exercício dos Naipes</b></Text>
      <Text>Navegação por Tabs</Text>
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
