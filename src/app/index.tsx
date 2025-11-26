import React, { useEffect, useState } from 'react';
import { 
  FlatList, 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View, 
  ActivityIndicator, 
  Alert 
} from 'react-native';
import { listTodos, createTodo, deleteTodo, editTodo } from '../services/api';

type Todo = { 
  id: string; 
  title: string; 
  done: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');

  async function load() {
    try {
      setLoading(true);
      const data = await listTodos();
      setTodos(data);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os itens');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    if (!title.trim()) return;

    try {
      setSubmitting(true);
      const newTodo = await createTodo({ title: title.trim(), done: false });
      setTodos((prev) => [newTodo, ...prev]);
      setTitle('');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível criar o item');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível remover o item');
    }
  }

  function startEdit(todo: Todo) {
    setEditingId(todo.id);
    setTitle(todo.title);
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle('');
  }

  async function handleSave() {
    if (!editingId || !title.trim()) return;

    try {
      setSubmitting(true);

      const updated = await editTodo(editingId, { title: title.trim() });

      setTodos(prev =>
        prev.map(t => (t.id === editingId ? updated : t))
      );

      setEditingId(null);
      setTitle('');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível editar o item');
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minha TODO List</Text>

      <View style={styles.form}>
        <TextInput
          placeholder={editingId ? "Editar tarefa" : "Adicionar tarefa"}
          value={title}
          onChangeText={setTitle}
          style={styles.input}
          editable={!submitting}
        />

        <TouchableOpacity
          style={[styles.button, submitting && styles.buttonDisabled]}
          onPress={editingId ? handleSave : handleAdd}
          disabled={submitting}
        >
          <Text style={styles.buttonText}>
            {editingId ? "Salvar" : submitting ? "..." : "Add"}
          </Text>
        </TouchableOpacity>

        {editingId && (
          <TouchableOpacity style={[styles.button, { backgroundColor: "#888" }]} onPress={cancelEdit}>
            <Text style={styles.buttonText}>Cancelar</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <ActivityIndicator color="#67159C" />
      ) : (
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 10, paddingVertical: 12 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardText}>{item.title}</Text>

              <View style={{ flexDirection: 'row', gap: 16 }}>
                <TouchableOpacity onPress={() => startEdit(item)}>
                  <Text style={[styles.remove, { color: '#A2E8FF' }]}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => handleDelete(item.id)}>
                  <Text style={styles.remove}>Remover</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#0A0A0F',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#F5F2FF',
    marginBottom: 12,
  },
  form: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#1A1A22',
    color: '#F5F2FF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
  },
  button: {
    backgroundColor: '#67159C',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#F5F2FF',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#14141C',
    padding: 14,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardText: {
    color: '#F5F2FF',
    fontSize: 16,
  },
  remove: {
    color: '#FF8FA3',
    fontWeight: 'bold',
  },
});
