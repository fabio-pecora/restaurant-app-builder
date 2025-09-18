import React from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const config = require('../restaurant.config.json');

const themeStyles = (()=>{
  switch(config.template){
    case 'classic-red': return { container: { backgroundColor: '#fff1f2' }, title: { color: '#be123c' }, text: { color: '#111827' } };
    case 'modern-dark': return { container: { backgroundColor: '#0a0a0a' }, title: { color: '#fafafa' }, text: { color: '#fafafa' } };
    case 'green-fresh': return { container: { backgroundColor: '#f0fdf4' }, title: { color: '#16a34a' }, text: { color: '#111827' } };
    case 'minimal-white': return { container: { backgroundColor: '#ffffff' }, title: { color: '#111827' }, text: { color: '#111827' } };
    case 'gold-elegant': return { container: { backgroundColor: '#fffbeb' }, title: { color: '#b45309' }, text: { color: '#111827' } };
    default: return { container: {}, title: {}, text: {} };
  }
})();

export default function App() {
  return (
    <SafeAreaView style={[styles.safe, themeStyles.container]}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.title, themeStyles.title]}>{config.name}</Text>
        <Text style={[styles.text, themeStyles.text]}>{config.homepageText}</Text>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, themeStyles.title]}>Menù</Text>
          {config.menu.map((sec, idx)=>(
            <View key={idx} style={styles.menuSection}>
              <Text style={[styles.menuTitle, themeStyles.title]}>{sec.title}</Text>
              {sec.items.map((it, j)=>(
                <Text key={j} style={[styles.text, themeStyles.text]}>
                  • {it.name}{it.price ? ` - ${it.price}` : ''}
                </Text>
              ))}
            </View>
          ))}
        </View>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, themeStyles.title]}>Chi siamo</Text>
          <Text style={[styles.text, themeStyles.text]}>{config.aboutText}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { padding: 16 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  text: { fontSize: 16 },
  section: { marginTop: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  menuSection: { marginBottom: 8 },
  menuTitle: { fontSize: 18, fontWeight: '600', marginBottom: 4 }
});
