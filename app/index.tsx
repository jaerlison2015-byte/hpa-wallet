import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carteira USDT (demo)</Text>
      <Text style={styles.balance}>Saldo: 0.00 USDT</Text>

      <TouchableOpacity style={[styles.btn, { backgroundColor: "#2563eb" }]}
        onPress={() => router.push("/send")}>
        <Text style={styles.btnText}>Enviar USDT</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { backgroundColor: "#16a34a" }]}
        onPress={() => router.push("/receive")}>
        <Text style={styles.btnText}>Receber USDT</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1720", alignItems: "center", justifyContent: "center", padding: 24 },
  title: { color: "#fff", fontSize: 22, fontWeight: "700", marginBottom: 12 },
  balance: { color: "#00e676", fontSize: 18, marginBottom: 24 },
  btn: { width: "90%", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 12 },
  btnText: { color: "#fff", fontSize: 18, fontWeight: "700" },
});
