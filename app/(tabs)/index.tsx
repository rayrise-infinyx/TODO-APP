import { StyleSheet, Text, View } from "react-native";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
export default function Index() {
  const todos = useQuery(api.todos.getTodos);
  console.log(todos);
  return (
    <View
      style={styles.container}
    >
      <Text>TODO SCREEN </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container :{
    backgroundColor:"#fff",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
})