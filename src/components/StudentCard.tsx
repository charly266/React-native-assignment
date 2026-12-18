
import { BookOpen, Mail } from 'lucide-react-native';
import { Image, StyleSheet, Text, View } from 'react-native';

import { Student } from '../types/Student';

type StudentCardProps = {
  student: Student;
};

export default function StudentCard({ student }: StudentCardProps) {
  const isActive = student.status === 'Active';

  return (
    <View style={styles.card}>
      <View style={styles.topSection}>
        <Image
          source={{ uri: student.image }}
          style={styles.profileImage}
        />

        <View style={styles.studentDetails}>
          <Text style={styles.name}>{student.name}</Text>

          <View
            style={[
              styles.statusBadge,
              isActive ? styles.activeBadge : styles.inactiveBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                isActive ? styles.activeText : styles.inactiveText,
              ]}
            >
              {student.status}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Mail size={17} color="#77718A" />
        <Text style={styles.infoText}>{student.email}</Text>
      </View>

      <View style={styles.infoRow}>
        <BookOpen size={17} color="#77718A" />
        <Text style={styles.infoText}>{student.course}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 18,
    marginBottom: 14,
    elevation: 2,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileImage: {
    width: 58,
    height: 58,
    borderRadius: 29,
    marginRight: 14,
  },
  studentDetails: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#252238',
    marginBottom: 7,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  activeBadge: {
    backgroundColor: '#E1F7E9',
  },
  inactiveBadge: {
    backgroundColor: '#FCE5E5',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  activeText: {
    color: '#208344',
  },
  inactiveText: {
    color: '#C13E3E',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
    gap: 10,
  },
  infoText: {
    fontSize: 13,
    color: '#77718A',
  },
});
