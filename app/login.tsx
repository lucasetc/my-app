import { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = () => {
    // Lógica de autenticação aqui
    alert('Login realizado!');
    router.replace('/1-home');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Login</Text>
        <TextInput
          style={styles.input}
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <Button title="Entrar" onPress={handleLogin} color="#f0a818"/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#7890a8' },
  title: { fontSize: 24, marginBottom: 16, textAlign: 'center', color: '#FFFFFF' },
  input: { borderWidth: 1, borderColor: '#FFFFFF', borderRadius: 4, padding: 8, marginBottom: 12, color: '#FFFFFF' },
  card: { width: '90%', maxWidth: 350, backgroundColor: '#304878', borderRadius: 12, padding: 24, borderWidth: 1, borderColor: '#304878', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 5, alignSelf: 'center' },
});