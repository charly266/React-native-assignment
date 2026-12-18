
import { Heart, UserRound } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

export default function AboutMe() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <UserRound size={23} color="#6C4AB6" />
        </View>

        <Text style={styles.heading}>About Me</Text>
      </View>

      <Text style={styles.description}>
        I am a student who enjoys learning new things, especially
        technology and software development. I am creative, curious,
        and passionate about improving my skills. I enjoy exploring
        new ideas and building useful applications that can make
        people's lives better.
      </Text>

      <View style={styles.footer}>
        <Heart size={16} color="#E66A91" />
        <Text style={styles.footerText}>
          Always learning, always growing.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    marginTop: 22,
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 12,
  },
  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: '#F0EAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#252238',
  },
  description: {
    fontSize: 15,
    lineHeight: 25,
    color: '#686477',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 18,
  },
  footerText: {
    fontSize: 13,
    color: '#6C4AB6',
    fontWeight: '600',
  },
});
