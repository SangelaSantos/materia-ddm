// src/app/index.tsx
import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

import { listTodos, createTodo, deleteTodo, updateTodo } from '../services/api';
type Todo = {
  id: string;
  title: string;
  done: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');


  async function load() {
    try {
      const data = await listTodos();
      setTodos(data || []);
    } catch {
      Alert.alert('Erro', 'Não foi possível carregar os TODOs');
    }
  }

  async function handleAdd() {
    if (!title.trim()) return;

    try {
      const newTodo = await createTodo({
        title: title.trim(),
        done: false,
      });

      setTodos(prev => [...prev, newTodo]);
      setTitle('');
    } catch {
      Alert.alert('Erro', 'Não foi possível criar a tarefa');
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteTodo(id);

      setTodos(prev => prev.filter(t => t.id !== id));
    } catch {
      Alert.alert('Erro', 'Não foi possível remover a tarefa');
    }
  }

  async function handleSaveEdit() {
    if (!editingId) return;
    if (!editingTitle.trim()) return;

    try {
      const updated = await updateTodo(editingId, {
        title: editingTitle.trim(),
      });

      setTodos(prev =>
        prev.map(t => (t.id === editingId ? updated : t))
      );

      setEditingId(null);
      setEditingTitle('');
    } catch {
      Alert.alert('Erro', 'Não foi possível editar');
    }
  }


  useEffect(() => {
    load();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>
        Quantidade de tarefas: {todos.length}
      </Text>

      <TextInput
        placeholder="Adicionar tarefa…"
        value={title}
        onChangeText={setTitle}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          marginTop: 20,
          padding: 10,
          borderRadius: 6,
        }}
      />

      <TouchableOpacity
        onPress={handleAdd}
        style={{
          backgroundColor: '#333',
          padding: 12,
          borderRadius: 6,
          marginTop: 10,
        }}
      >
        <Text style={{ color: 'white', textAlign: 'center', fontWeight: 'bold' }}>
          Adicionar
        </Text>
      </TouchableOpacity>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        style={{ marginTop: 20 }}

        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 8 }}>

            {editingId === item.id ? (
              <TextInput
                value={editingTitle}
                onChangeText={setEditingTitle}
                style={{ borderWidth: 1, padding: 6, flex: 1 }}
              />
            ) : (
              <Text style={{ flex: 1 }}>{item.title}</Text>
            )}

            {editingId === item.id ? (
              <TouchableOpacity onPress={handleSaveEdit} style={{ marginLeft: 10 }}>
                <Text>Salvar</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  setEditingId(item.id);
                  setEditingTitle(item.title);
                }}
                style={{ marginLeft: 10 }}
              >
                <Text>Editar</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={() => deleteTodo(item.id)}
              style={{ marginLeft: 10 }}
            >
              <Text>X</Text>
            </TouchableOpacity>

          </View>
        )}

      />
    </View>
  );
}