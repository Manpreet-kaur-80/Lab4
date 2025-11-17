import React from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

// Part 1: destructure addTask from props
export default function ToDoForm({ addTask }) {
  // Part 2: local state for the input
  const [taskText, setTaskText] = React.useState('');

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Add a new task that you want to ...."
        // updated taskText as the user types 
        onChangeText={(text) => setTaskText(text)}
        value={taskText}
      />

      {/* Part 2: pass taskText to addTask */}
      <Button
        title="Add Task"
        onPress={() => {
          addTask(taskText);
          // Part 4: clear input after adding
          setTaskText('');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
  },
});


