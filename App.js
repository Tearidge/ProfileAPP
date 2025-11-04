import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from './components/ProfileCard';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Mobil Uygulama</Text>
        
          <ScrollView>
            <ProfileCard
              name="Barış Alper Yılmaz"
              role="Ayaksız"
              imageSource={require('./assets/ada.png')}
              bio=""
              location="Turkey, TR"
            />
            <ProfileCard
              name="Grace Hopper"
              role="Müzisyen"
              imageSource={require('./assets/grace.png')}
              bio=""
              location="New York, USA"
            />
            <ProfileCard
              name="Dusan Tadic"
              role="Maestro"
              imageSource={require('./assets/hedy.png')}
              bio=""
              location="Serbia, RS"
            />
          </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});