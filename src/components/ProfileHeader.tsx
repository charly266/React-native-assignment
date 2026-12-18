
import { Sparkles } from 'lucide-react-native';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function ProfileHeader() {
  return (
    <View style={styles.container}>
      <View style={styles.topLabel}>
        <Sparkles size={16} color="#FFFFFF" />
        <Text style={styles.label}>MY PERSONAL PROFILE</Text>
      </View>

      <Image
        source={require('../../assets/images/profile.jpg')}
        style={styles.profileImage}
      />

      <Text style={styles.name}>Igihozo Charlene</Text>

      <Text style={styles.profession}>
        Student | Aspiring Frontend Developer
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#6C4AB6',
    alignItems: 'center',
    paddingTop: 35,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },
  topLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 25,
  },
  label: {
    color: '#E5D9FF',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    marginBottom: 18,
  },
  name: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  profession: {
    color: '#E5D9FF',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#573B99',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 18,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
});

