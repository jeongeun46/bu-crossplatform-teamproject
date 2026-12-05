import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import Button from './Button';

const Item = ({ todo, onToggle, onPress }) => (
  <View>
    <Button title={todo.checked ? '☑' : '☐'} onPress={() => onToggle(todo.id)} />
    <TouchableOpacity onPress={() => onPress(todo.id)}>
      <Text>{todo.checked ? `${todo.title} (완료)` : todo.title}</Text>
      <Text>{todo.date}</Text>
      <Text>{todo.dDay}</Text>
      <Text>{todo.priority || '보통'}</Text>
    </TouchableOpacity>
  </View>
);

Item.propTypes = {
  todo: PropTypes.object.isRequired,
  onToggle: PropTypes.func.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default Item;
