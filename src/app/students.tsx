
import { FlatList, StyleSheet, Text, View } from 'react-native';

import StudentCard from '../components/StudentCard';
import { students } from '../data/students';

export default function StudentsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>OUR TRAINING PROGRAM</Text>
        <Text style={styles.title}>Student Directory</Text>
        <Text style={styles.description}>
          Meet the students learning and growing together.
        </Text>
      </View>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <StudentCard student={item} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1FC',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 22,
  },
  subtitle: {
    color: '#6C4AB6',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#252238',
    marginTop: 8,
  },
  description: {
    color: '#77718A',
    fontSize: 14,
    marginTop: 8,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
});
