
import {
  BookOpen,
  Clapperboard,
  Code2,
  Compass,
  Music,
} from 'lucide-react-native';

import { StyleSheet, Text, View } from 'react-native';

const hobbies = [
  { name: 'Reading Books', icon: BookOpen },
  { name: 'Coding', icon: Code2 },
  { name: 'Listening to Music', icon: Music },
  { name: 'Watching Movies', icon: Clapperboard },
  { name: 'Exploring Places', icon: Compass },
];

export default function Hobbies() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Hobbies</Text>

      <View style={styles.hobbiesContainer}>
        {hobbies.map((hobby, index) => {
          const Icon = hobby.icon;

          return (
            <View key={index} style={styles.hobbyCard}>
              <Icon size={24} color="#6C4AB6" />
              <Text style={styles.hobbyName}>{hobby.name}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#252238',
    marginBottom: 16,
  },
  hobbiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  hobbyCard: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    minHeight: 110,
  },
  hobbyName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#252238',
    textAlign: 'center',
  },
});
