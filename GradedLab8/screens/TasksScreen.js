// screens/TasksScreen.js
import React, { useContext, useEffect, useState } from "react";
import { View, Text, Button, FlatList, TextInput } from "react-native";
import { db } from "../firebaseConfig";
import { doc, onSnapshot, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { ProjectContext } from "../ProjectContext";

export default function TasksScreen({ navigation }) {
  const { selectedProject, setSelectedProject } = useContext(ProjectContext);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    if (!selectedProject) return;

    const projectRef = doc(db, "projects", selectedProject.id);
    const unsub = onSnapshot(projectRef, (docSnap) => {
      if (!docSnap.exists()) {
        // Project deleted → go back safely
        setSelectedProject(null);
        navigation.navigate("Projects");
        return;
      }
      setTasks(docSnap.data().tasks || []);
    });

    return () => unsub();
  }, [selectedProject]);

  const addTask = async () => {
    if (!newTask.trim()) return;
    const projectRef = doc(db, "projects", selectedProject.id);
    await updateDoc(projectRef, {
      tasks: arrayUnion(newTask)
    });
    setNewTask("");
  };

  const deleteTask = async (task) => {
    const projectRef = doc(db, "projects", selectedProject.id);
    await updateDoc(projectRef, {
      tasks: arrayRemove(task)
    });
  };

  if (!tasks.length) {
    return (
      <View style={{ padding: 20 }}>
        <Text>No tasks found for this project.</Text>
        <TextInput
          value={newTask}
          onChangeText={setNewTask}
          placeholder="New Task"
          style={{ borderWidth: 1, marginVertical: 8, padding: 8 }}
        />
        <Button title="Add Task" onPress={addTask} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={tasks}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 10 }}>
            <Text>{item}</Text>
            <Button title="Delete" onPress={() => deleteTask(item)} />
          </View>
        )}
      />
      <TextInput
        value={newTask}
        onChangeText={setNewTask}
        placeholder="New Task"
        style={{ borderWidth: 1, marginVertical: 8, padding: 8 }}
      />
      <Button title="Add Task" onPress={addTask} />
    </View>
  );
}
