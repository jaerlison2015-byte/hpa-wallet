import * as Clipboard from "expo-clipboard";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import QRCode from "react-native-qrcode-svg";

export default function Receive() {
  const router = useRouter();
  const [amount, setAmount] = useState("");
  const [invoice, setInvoice] = useState("");

  const generateInvoice = () => {
    if (!amount) {
      Alert.alert("Erro", "Digite um valor em USDT");
      return;
    }
    const fakeInvoice = `lnusdt1demo_${amount}_hpa_wallet_${Date.now()}`;
    setInvoice(fakeInvoice);
  };

  const copyInvoice = async () => {
    if (!invoice) return;
    await Clipboard.setStringAsync(invoice);
    Alert.alert("Copiado", "Invoice copiada para a área de transferência");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Receber USDT</Text>

      <TextInput
        placeholder="Valor em USDT"
        placeholderTextColor="#9aa4b2"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={styles.input}
      />

      <TouchableOpacity style={[styles.btn, { backgroundColor: "#16a34a" }]} onPress={generateInvoice}>
        <Text style={styles.btnText}>Gerar Invoice</Text>
      </TouchableOpacity>

      {invoice !== "" && (
        <View style={styles.qrBox}>
          <QRCode value={invoice} size={200} />
          <Text style={styles.invoice} numberOfLines={2}>{invoice}</Text>

          <TouchableOpacity style={[styles.btn, { backgroundColor: "#2563eb" }]} onPress={copyInvoice}>
            <Text style={styles.btnText}>Copiar Invoice</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity style={styles.link} onPress={() => router.back()}>
        <Text style={styles.linkText}>← Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f1720", alignItems: "center", justifyContent: "center", padding: 20 },
  title: { color: "#fff", fontSize: 20, fontWeight: "700", marginBottom: 12 },
  input: { backgroundColor: "#0b1220", color: "#fff", padding: 12, borderRadius: 10, width: "90%", marginBottom: 12 },
  btn: { padding: 14, borderRadius: 10, alignItems: "center", marginTop: 6, width: "90%" },
  btnText: { color: "#fff", fontWeight: "700" },
  qrBox: { marginTop: 20, alignItems: "center", gap: 12 },
  invoice: { color: "#9aa4b2", textAlign: "center", marginTop: 8, width: "90%" },
  link: { marginTop: 16 },
  linkText: { color: "#9aa4b2" },
});
