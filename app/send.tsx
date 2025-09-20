import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Send() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanning, setScanning] = useState(false);
  const [invoice, setInvoice] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  if (scanning) {
    if (!permission?.granted) {
      return (
        <View style={styles.center}>
          <Text style={{ color: "red" }}>Sem permissão para usar a câmera</Text>
        </View>
      );
    }

    return (
      <CameraView
        style={{ flex: 1 }}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={({ data }) => {
          if (data && !invoice) {
            setInvoice(data);
            setScanning(false);
            Alert.alert("QR lido", data);
          }
        }}
      />
    );
  }

  const confirmSend = () => {
    if (!invoice) return Alert.alert("Erro", "Cole ou escaneie uma invoice.");
    if (!amount) return Alert.alert("Erro", "Informe a quantidade.");
    Alert.alert("Sucesso", `Simulação: Enviando ${amount} USDT para\n${invoice}`);
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enviar USDT</Text>

      <TextInput
        placeholder="Cole a invoice ou leia QR"
        placeholderTextColor="#9aa4b2"
        value={invoice}
        onChangeText={setInvoice}
        style={styles.input}
        multiline
      />

      <TextInput
        placeholder="Quantidade (USDT)"
        placeholderTextColor="#9aa4b2"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={styles.input}
      />

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: "#2563eb" }]}
        onPress={() => setScanning(true)}
      >
        <Text style={styles.btnText}>Ler QR Code</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: "#16a34a" }]}
        onPress={confirmSend}
      >
        <Text style={styles.btnText}>Confirmar Envio</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.link} onPress={() => router.back()}>
        <Text style={styles.linkText}>← Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1720", padding: 20, gap: 12, justifyContent: "center" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0f1720" },
  title: { color: "#fff", fontSize: 20, fontWeight: "700", marginBottom: 8, textAlign: "center" },
  input: {
    backgroundColor: "#0b1220",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1f2a36",
  },
  btn: { padding: 14, borderRadius: 10, alignItems: "center", marginTop: 6 },
  btnText: { color: "#fff", fontWeight: "700" },
  link: { marginTop: 8, alignItems: "center" },
  linkText: { color: "#9aa4b2" },
});
