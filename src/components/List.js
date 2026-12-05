import React from 'react';
import { ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import Item from './Item';

const List = ({ todos, onToggle, onItemPress }) => (
  <ScrollView>
    {todos.map((todo) => (
      <Item key={todo.id} todo={todo} onToggle={onToggle} onPress={onItemPress} />
    ))}
  </ScrollView>
);

List.propTypes = {
  todos: PropTypes.array.isRequired,
  onToggle: PropTypes.func.isRequired,
  onItemPress: PropTypes.func.isRequired,
};

export default List;
