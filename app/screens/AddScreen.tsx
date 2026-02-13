import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const saveData = async () => {
    if (!name || !imageUrl) {
      Alert.alert('ผิดพลาด', 'กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    try {
      const existingData = await AsyncStorage.getItem('@my_items');
      const items = existingData ? JSON.parse(existingData) : [];
      const newItem = { id: Date.now().toString(), name, imageUrl };
      items.push(newItem);
      await AsyncStorage.setItem('@my_items', JSON.stringify(items));
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', 'ไม่สามารถบันทึกได้');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Item Name</Text>
        <TextInput style={styles.input} placeholder="เช่น แมวส้มสุดหล่อ" value={name} onChangeText={setName} />
        
        <Text style={styles.label}>Image URL (HTTPS)</Text>
        <TextInput style={styles.input} placeholder="https://..." value={imageUrl} onChangeText={setImageUrl} autoCapitalize="none" />
        
        <TouchableOpacity style={styles.btn} onPress={saveData}>
          <Text style={styles.btnText}>Save To Storage</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  form: { padding: 25 },
  label: { fontSize: 16, fontWeight: '600', color: '#555', marginBottom: 8 },
  input: { backgroundColor: '#F5F5F5', padding: 15, borderRadius: 10, marginBottom: 20, fontSize: 16 },
  btn: { backgroundColor: '#2196F3', padding: 18, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});