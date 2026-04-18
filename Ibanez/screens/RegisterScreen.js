import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirm, setConfirm] = React.useState('');

  const handleRegister = () => {
    if (!name || !email || !password || !confirm) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }
    Alert.alert('Success', 'Account created!', [
      { text: 'Log In', onPress: () => navigation.navigate('Login') },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.inner}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join us today</Text>

        {[
          { label: 'Full Name', value: name, set: setName, opts: {} },
          { label: 'Email', value: email, set: setEmail, opts: { keyboardType: 'email-address', autoCapitalize: 'none' } },
          { label: 'Password', value: password, set: setPassword, opts: { secureTextEntry: true } },
          { label: 'Confirm Password', value: confirm, set: setConfirm, opts: { secureTextEntry: true } },
        ].map(({ label, value, set, opts }) => (
          <TextInput
            key={label}
            style={styles.input}
            placeholder={label}
            value={value}
            onChangeText={set}
            {...opts}
          />
        ))}

        <TouchableOpacity style={styles.btn} onPress={handleRegister}>
          <Text style={styles.btnText}>Register</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  inner: { padding: 24, paddingTop: 40 },
  back: { marginBottom: 24 },
  backText: { color: '#6366f1', fontSize: 15 },
  title: { fontSize: 28, fontWeight: '700', color: '#111827', marginBottom: 6 },
  subtitle: { fontSize: 15, color: '#6b7280', marginBottom: 32 },
  input: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#e5e7eb',
    borderRadius: 10, padding: 14, fontSize: 15, marginBottom: 14,
  },
  btn: {
    backgroundColor: '#6366f1', borderRadius: 10,
    padding: 15, alignItems: 'center', marginTop: 8,
  },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});