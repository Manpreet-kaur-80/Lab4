/**
 * By Manpreet Kaur
 * Lab 4: Event Handling & State Lifting
 */

import React from 'react';
import {
  SafeAreaView, StyleSheet, Pressable, View,Text, ScrollView, } from 'react-native';
import ToDoForm from '@/components/ToDoForm';


export default function App() {
  // Part 3: tasks state in the parent
  const [tasks, setTasks] = React.useState([
    'Do laundry',
    'Go to gym',
    'Walk dog',
  ]);

  // Part 1 + Part 3: addTask function
  const addTask = (taskText) => {
    const trimmed = taskText.trim();
    if (!trimmed) return; // optional: block empty tasks

    // optional: block duplicates
    if (tasks.includes(trimmed)) return;

    setTasks([...tasks, trimmed]);
  };

  return (
    <SafeAreaView>
      <ScrollView>
        {tasks.map((task, index) => (
          <Pressable key={index}>
            <View style={styles.task}>
              <Text style={styles.taskText}>{task}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      {/* Part 1: pass addTask as a prop */}
      <ToDoForm addTask={addTask} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  task: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  completed: {
    backgroundColor: '#e0e0e0',
  },
  taskText: {
    fontSize: 16,
  },
});



