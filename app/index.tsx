import { SourceSerifPro_400Regular, SourceSerifPro_600SemiBold, useFonts } from '@expo-google-fonts/source-serif-pro';
import Checkbox from 'expo-checkbox';
import { useState } from 'react';
import { Dimensions, FlatList, Pressable, Text, View } from "react-native";
import styles from "./styles/style";
import { Plus } from 'lucide-react-native';

export default function Index() {
  const { width, height } = Dimensions.get('window');
  const [fontsLoaded] = useFonts({
    SourceSerifPro_400Regular,
    SourceSerifPro_600SemiBold
  });

  const [tasks, setTasks] = useState([
    { id: '1', text: 'Buy groceries', time: '12:00AM', completed: false },
    { id: '2', text: 'Walk the dog', time: '12:00AM', completed: false },
    { id: '3', text: 'Read a book', time: '12:00AM', completed: false },
  ]);

  const handleToggleTask = (id: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  if (!fontsLoaded) {
    return (
      <View style={styles.outerContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.outerContainer}>
      <View style={[styles.innerContainer]}>
        <View style={[styles.taskContainer]}>
          <Text style={[styles.headerText]}>
            Task of the day
          </Text>
          <View style={styles.taskList}>
            <FlatList
              data={tasks}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.taskItem}>
                  <Checkbox
                    value={item.completed}
                    onValueChange={() => handleToggleTask(item.id)}
                    style={styles.checkbox}
                    color={item.completed ? '#9F8170' : '#999'}
                  />
                  <View style={styles.taskDesc}>
                    <Text style={[styles.taskText, item.completed && styles.taskTextCompleted]}>
                      {item.text}
                    </Text>
                    <Text style={[styles.taskTime, item.completed && styles.taskTimeCompleted]}>
                      {item.time}
                    </Text>
                  </View>
                </View>
              )}
            />
          </View>
        </View>
        <Pressable>

        </Pressable>
      </View>
    </View>
  );
}