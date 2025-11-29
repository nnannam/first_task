
import { SafeAreaView, View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.card}>
        {/* Аватар */}
        <Image
          style={styles.avatar}
          source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
        />

        {/* Текстовый блок */}
        <View style={styles.textContainer}>
          <Text style={styles.name}>Анна Иванова</Text>
          <Text style={styles.title}>Senior Frontend Developer</Text>
          <Text style={styles.bio}>
            Люблю React Native, путешествия и кофе. Разрабатываю мобильные приложения уже 5 лет.
          </Text>
        </View>

        {/* Блок навыков */}
        <View style={styles.skillsContainer}>
          <Text style={styles.skill}>JavaScript</Text>
          <Text style={styles.skill}>React</Text>
          <Text style={styles.skill}>UI/UX</Text>
          <Text style={styles.skill}>Team Lead</Text>
          <Text style={styles.skill}>React Native</Text>
        </View>

        {/* Кнопка */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Подписаться</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    width: '80%',
    maxWidth: 400,
    // Тень для iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    // Тень для Android
    elevation: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: '#636363',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 16,
  },
  skill: {
    backgroundColor: '#e0e0e0',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#007AFF', // синий цвет
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
});
