import { Link } from 'expo-router';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function Login() {
  return (
    <View style={styles.container}>
      <View style={styles.bg} />
      <View style={styles.card}>
        <Text style={styles.hello}>Hello</Text>
        <Text style={styles.signin}>Sign in!</Text>
        <TextInput placeholder="Email" style={styles.input} />
        <TextInput placeholder="Password" secureTextEntry style={styles.input} />
        <Text style={styles.forgot}>Forgot password?</Text>
        <Link href="/dashboard" style={styles.btn}>
          <Text style={styles.btnText}>SIGN IN</Text>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#e91e63' },
  card: { marginTop: 120, marginHorizontal: 30, backgroundColor: 'white', borderRadius: 35, padding: 35, elevation: 20 },
  hello: { fontSize: 40, color: '#e91e63', fontWeight: 'bold', textAlign: 'center' },
  signin: { fontSize: 40, color: '#333', fontWeight: 'bold', textAlign: 'center', marginBottom: 40 },
  input: { backgroundColor: '#f5f5f5', padding: 18, borderRadius: 30, marginBottom: 15, fontSize: 16 },
  forgot: { textAlign: 'center', color: '#999', marginVertical: 20 },
  btn: { backgroundColor: '#e91e63', padding: 18, borderRadius: 30, alignItems: 'center' },
  btnText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
});