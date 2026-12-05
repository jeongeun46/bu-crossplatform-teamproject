import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'todolist';

export async function saveTodos(todos) {
  await AsyncStorage.setItem(KEY, JSON.stringify(todos));
}

export async function loadTodos() {
  const storedTodos = await AsyncStorage.getItem(KEY);
  return storedTodos === null ? [] : JSON.parse(storedTodos);
}
