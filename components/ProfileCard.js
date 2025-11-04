import { StyleSheet, Text, View, Image, TouchableOpacity, Alert } from 'react-native';

export default function ProfileCard({ name, role, imageSource, bio, location }) {
  
  const handlePress = () => {
    Alert.alert('Profile', `${name}'in profiline dokundunuz!`);
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <View style={styles.card}>
        <Image source={imageSource} style={styles.avatar} />
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>
        {bio && <Text style={styles.bio}>{bio}</Text>}
        {location && <Text style={styles.location}>📍 {location}</Text>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#f0f2f5',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  role: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  bio: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 15,
    lineHeight: 20,
  },
  location: {
    fontSize: 14,
    color: '#555',
    marginTop: 8,
  },
});