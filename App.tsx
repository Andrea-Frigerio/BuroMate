import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Alert, TextInput } from 'react-native';
import { useState, useEffect } from 'react';
import { ThemeProvider } from './src/components/ThemeProvider';
import { GradientCard } from './src/components/GradientCard';
import { CTAButton } from './src/components/CTAButton';
import { healthCheck } from './src/services/api';
import { APP_CONFIG } from './src/constants';

export default function App() {
  const [serverStatus, setServerStatus] = useState<string>('Checking...');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    checkServerHealth();
  }, []);

  const checkServerHealth = async () => {
    try {
      const response = await healthCheck();
      setServerStatus('✅ Server connected');
    } catch (error) {
      setServerStatus('❌ Server disconnected');
    }
  };

  const handleSignup = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    try {
      Alert.alert('Success', 'Account created successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to create account');
    }
  };

  const handleSignin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    try {
      Alert.alert('Success', 'Signed in successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in');
    }
  };

  return (
    <ThemeProvider>
      <View style={styles.container}>
        <Text style={styles.title}>{APP_CONFIG.name}</Text>
        <Text style={styles.subtitle}>{APP_CONFIG.description}</Text>
        <Text style={styles.status}>{serverStatus}</Text>
        
        <GradientCard style={styles.formCard}>
          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            
            <View style={styles.buttonContainer}>
              <CTAButton style={styles.button} onPress={handleSignup}>
                Sign Up
              </CTAButton>
              <CTAButton style={styles.button} onPress={handleSignin}>
                Sign In
              </CTAButton>
            </View>
          </View>
        </GradientCard>

        <StatusBar style="auto" />
      </View>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1E293B',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: '#64748B',
    textAlign: 'center',
  },
  status: {
    fontSize: 16,
    marginBottom: 30,
    color: '#64748B',
  },
  formCard: {
    width: '100%',
    maxWidth: 400,
  },
  form: {
    padding: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  button: {
    flex: 1,
  },
});