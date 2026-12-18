
import { GraduationCap, UserRound } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

type PersonalInfoProps = {
  label: string;
  value: string;
  icon: 'age' | 'profession';
};

export default function PersonalInfo({
  label,
  value,
  icon,
}: PersonalInfoProps) {
  const Icon = icon === 'age' ? UserRound : GraduationCap;

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon size={24} color="#6C4AB6" />
      </View>

      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    gap: 14,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F0EAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#888888',
    fontSize: 13,
  },
  value: {
    color: '#252238',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
