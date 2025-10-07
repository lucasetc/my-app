/*Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass*/
/*npm install*/
/*npx expo start*/
import { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function HomeScreen() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<string[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');

  const addTask = () => {
    if (task.trim()) {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  const deleteTask = (index: number) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja excluir esta tarefa?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive', 
          onPress: () => {
            setTasks(tasks.filter((_, i) => i !== index));
            if (editingIndex === index) {
              setEditingIndex(null);
              setEditingText('');
            }
          }
        },
      ],
      { cancelable: true }
    );
  };

  const startEditing = (index: number) => {
    setEditingIndex(index);
    setEditingText(tasks[index]);
  };

  const saveEdit = (index: number) => {
    if (editingText.trim()) {
      const updatedTasks = [...tasks];
      updatedTasks[index] = editingText;
      setTasks(updatedTasks);
      setEditingIndex(null);
      setEditingText('');
    }
  };

  return (
    <View style={styles.container}>
        <View style={styles.card}>
            <Text style={styles.title}>Minha To Do List</Text>
            <View style={styles.inputRow}>
                <TextInput
                style={styles.input}
                placeholder="Nova tarefa"
                value={task}
                onChangeText={setTask}
                />
                <Button title="Adicionar" onPress={addTask} color="#f0a818" />
            </View>
            <FlatList
                data={tasks}
                keyExtractor={(_, idx) => idx.toString()}
                renderItem={({ item, index }) => (
                <View style={styles.taskItemRow}>
                  {editingIndex === index ? (
                    <>
                      <TextInput
                        style={[styles.input, { flex: 2, marginRight: 4, color: '#000000' }]}
                        value={editingText}
                        onChangeText={setEditingText}
                      />
                      <TouchableOpacity onPress={() => saveEdit(index)} style={styles.editBtn}>
                        <Text style={styles.editBtnText}>Salvar</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => setEditingIndex(null)} style={styles.cancelBtn}>
                        <Text style={styles.cancelBtnText}>Cancelar</Text>
                      </TouchableOpacity>
                    </>
                  ) : (
                    <>
                      <Text style={[styles.taskText, { flex: 2 }]}>{item}</Text>
                      <TouchableOpacity onPress={() => startEditing(index)} style={styles.editBtn}>
                        <Text style={styles.editBtnText}>Editar</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => deleteTask(index)} style={styles.deleteBtn}>
                        <Text style={styles.deleteBtnText}>Excluir</Text>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
                )}
                ListEmptyComponent={<Text style={styles.empty}>Nenhuma tarefa ainda.</Text>}
            />
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#7890a8', justifyContent: 'center', alignContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center', color: '#FFFFFF' },
  inputRow: { flexDirection: 'row', marginBottom: 16 },
  input: { flex: 1, borderWidth: 1, borderColor: '#FFFFFF', color: '#FFFFFF', borderRadius: 4, padding: 8, marginRight: 8 },
  taskItem: { backgroundColor: '#FFFFFF', padding: 12, borderRadius: 4, marginBottom: 8, borderWidth: 1, borderColor: '#FFFFFF' },
  taskText: { fontSize: 16 },
  empty: { textAlign: 'center', color: '#888', marginTop: 32 },
  card: { width: '100%', maxWidth: 600, minHeight: 450, backgroundColor: '#304878', borderRadius: 12, padding: 24, borderWidth: 1, borderColor: '#304878', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 5, alignSelf: 'center' },
  taskItemRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 4, marginBottom: 8, borderWidth: 1, borderColor: '#FFFFFF', padding: 8 },
  editBtn: { backgroundColor: '#f0a818', padding: 6, borderRadius: 4, marginLeft: 4 },
  editBtnText: { color: '#FFFFFF', fontWeight: 'bold' },
  deleteBtn: { backgroundColor: '#e53935', padding: 6, borderRadius: 4, marginLeft: 4 },
  deleteBtnText: { color: '#FFFFFF', fontWeight: 'bold' },
  cancelBtn: { backgroundColor: '#888', padding: 6, borderRadius: 4, marginLeft: 4 },
  cancelBtnText: { color: '#FFFFFF', fontWeight: 'bold' },
});