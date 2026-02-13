import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';

export default function DeleteScreen() {
  const [items, setItems] = useState([]);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    const data = await AsyncStorage.getItem('@my_items');
    if (data) setItems(JSON.parse(data));
  };

  const deleteItem = async (id: string) => {
    const filteredItems = items.filter((item: any) => item.id !== id);
    await AsyncStorage.setItem('@my_items', JSON.stringify(filteredItems));
    setItems(filteredItems);
  };

  const clearAll = () => {
    Alert.alert("ยืนยันการลบ", "คุณต้องการลบข้อมูลทั้งหมดใช่หรือไม่?", [
      { text: "ยกเลิก" },
      { text: "ลบทั้งหมด", onPress: async () => {
          await AsyncStorage.removeItem('@my_items');
          setItems([]);
      }, style: 'destructive'}
    ]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.clearBtn} onPress={clearAll}>
        <Text style={styles.clearBtnText}>Clear All Data</Text>
      </TouchableOpacity>
      
      <FlatList
        data={items}
        renderItem={({ item }: any) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <TouchableOpacity onPress={() => deleteItem(item.id)}>
              <MaterialIcons name="delete-sweep" size={28} color="#FF5252" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#F0F2F5' },
  clearBtn: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#FF5252', padding: 10, borderRadius: 8, marginBottom: 15, alignItems: 'center' },
  clearBtnText: { color: '#FF5252', fontWeight: 'bold' },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, backgroundColor: '#fff', marginBottom: 10, borderRadius: 12, alignItems: 'center' },
  name: { fontSize: 16, color: '#333', fontWeight: '500' }
});2