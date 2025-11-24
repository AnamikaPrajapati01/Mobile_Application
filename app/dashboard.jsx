import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');

  useEffect(() => { loadExpenses(); }, []);

  const loadExpenses = async () => {
    const saved = await AsyncStorage.getItem('expenses');
    if (saved) setExpenses(JSON.parse(saved));
  };

  const saveExpense = async () => {
    if (!amount || !desc) return Alert.alert("Please fill all fields");
    const newExp = { amount: parseFloat(amount), desc, date: new Date().toLocaleDateString() };
    const updated = [...expenses, newExp];
    setExpenses(updated);
    await AsyncStorage.setItem('expenses', JSON.stringify(updated));
    setAmount(''); setDesc(''); setShowPopup(false);
    Alert.alert("Success!", "Expense added!");
  };

  const total = expenses.reduce((s, e) => s + e.amount, 0).toFixed(2);

  const menu = [
    { title: "Add Expense",     color: "#FF5252" },
    { title: "View Expenses",   color: "#4CAF50" },
    { title: "Total Balance",   color: "#FFC107" },
    { title: "Categories",      color: "#9C27B0" },
    { title: "Monthly Report",  color: "#2196F3" },
    { title: "Settings",        color: "#E91E63" },
    { title: "Logout",          color: "#F44336" },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.hello}>Hello,</Text>
        <Text style={styles.title}>Expense Master</Text>
        <Text style={styles.crown}>👑</Text>
      </View>

      {/* Cards Grid */}
      <ScrollView contentContainerStyle={styles.grid}>
        {menu.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.card, { backgroundColor: item.color }]}
            onPress={() => {
              if (item.title === "Add Expense") setShowPopup(true);
              else if (item.title === "View Expenses")
                Alert.alert("Your Expenses", expenses.length ? expenses.map(e => `${e.date}: ₹${e.amount} - ${e.desc}`).join('\n') : "No expenses yet");
              else if (item.title === "Total Balance")
                Alert.alert("Total Spent", `₹${total}`);
              else Alert.alert(item.title, "Feature ready!");
            }}
          >
            <Text style={styles.icon}>{getIcon(item.title)}</Text>
            <Text style={styles.cardText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Popup */}
      {showPopup && (
        <View style={styles.popup}>
          <Text style={styles.popupTitle}>Add New Expense</Text>
          <TextInput placeholder="Amount (₹)" value={amount} onChangeText={setAmount} keyboardType="numeric" style={styles.input} />
          <TextInput placeholder="Description" value={desc} onChangeText={setDesc} style={styles.input} />
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.saveBtn} onPress={saveExpense}>
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowPopup(false)}>
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const getIcon = (title) => {
  const icons = {
    "Add Expense": "➕",
    "View Expenses": "📝",
    "Total Balance": "💰",
    "Categories": "📊",
    "Monthly Report": "📈",
    "Settings": "⚙️",
    "Logout": "🚪",
  };
  return icons[title] || "●";
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E3F2FD' },
  header: {
    backgroundColor: '#5E35B1',
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  hello: { color: 'white', fontSize: 22 },
  title: { color: 'white', fontSize: 32, fontWeight: 'bold', marginTop: 5 },
  crown: { fontSize: 50, marginTop: 10 },
  grid: { padding: 20, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: '46%',
    height: 150,
    borderRadius: 25,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },
  icon: { fontSize: 40, marginBottom: 8 },
  cardText: { color: 'white', fontSize: 14, fontWeight: '600', textAlign: 'center' },
  popup: { position: 'absolute', top: '25%', left: 40, right: 40, backgroundColor: 'white', padding: 25, borderRadius: 25, elevation: 20 },
  popupTitle: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', color: '#5E35B1', marginBottom: 20 },
  input: { backgroundColor: '#f0f0f0', padding: 15, borderRadius: 15, marginBottom: 15 },
  btnRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  saveBtn: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 15, flex: 1, marginRight: 10, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#F44336', padding: 15, borderRadius: 15, flex: 1, marginLeft: 10, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: 'bold' },
});