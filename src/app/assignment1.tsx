
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import AboutMe from '../components/AboutMe';
import Hobbies from '../components/Hobbies';
import PersonalInfo from '../components/PersonalInfo';
import ProfileHeader from '../components/ProfileHeader';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <ProfileHeader />

      <View style={styles.content}>
        <Text style={styles.heading}>Personal Information</Text>

        <PersonalInfo
          label="Age"
          value="12"
          icon="age"
        />

        <PersonalInfo
          label="Profession"
          value="Student"
          icon="profession"
        />
       <AboutMe/>
        <Hobbies/>
      </View>
    </ScrollView>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1FC',
  },
  content: {
    padding: 20,
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#252238',
    marginBottom: 16,
  },
});
