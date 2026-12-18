
import { router } from 'expo-router';
import {
  Calculator,
  UserRound,
  Users
} from 'lucide-react-native';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const assignments = [
  { id: '1', title: 'Personal Introduction', description: 'Learn about me', icon: UserRound, route: '/assignment1' },
  { id: '2', title: 'Student Directory', description: 'Explore student profiles', icon: Users, route: '/students' },
   { id: '3', title: 'Expense Calculator', description: 'Manage your expenses', icon: Calculator, route: '/assignment3' },
  

];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        
        <Text style={styles.title}>Assignment Hub</Text>
        <Text style={styles.description}>
          Explore all my React Native assignments in one place.
        </Text>
      </View>

      <View style={styles.content}>
        {assignments.map((assignment) => {
          const Icon = assignment.icon;

          return (
            <Pressable
              key={assignment.id}
              style={styles.card}
              onPress={() => router.push(assignment.route as any)}
            >
              <View style={styles.iconBox}>
                <Icon size={25} color="#6C4AB6" />
              </View>

              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>
                  {assignment.id}. {assignment.title}
                </Text>
                <Text style={styles.cardDescription}>
                  {assignment.description}
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1FC',
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 65,
    paddingBottom: 25,
  },
  subtitle: {
    color: '#6C4AB6',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#252238',
    marginTop: 10,
  },
  description: {
    fontSize: 14,
    color: '#77718A',
    marginTop: 8,
    lineHeight: 21,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#EEE7FC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardText: {
    flex: 1,
    marginLeft: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#252238',
  },
  cardDescription: {
    fontSize: 12,
    color: '#77718A',
    marginTop: 5,
  },
  arrow: {
    fontSize: 27,
    color: '#6C4AB6',
  },
});
