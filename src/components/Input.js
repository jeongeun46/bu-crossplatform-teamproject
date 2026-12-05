import React from 'react';
import { TextInput } from 'react-native';
import PropTypes from 'prop-types';

const Input = ({ placeholder, value, onChangeText, onSubmitEditing, onBlur, required, onValidationError, multiline }) => {
  const _handleSubmit = () => {
    if (required && !value.trim()) {
      onValidationError('내용을 입력해주세요.');
      return;
    }
    onSubmitEditing(value);
  };

  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={_handleSubmit}
      onBlur={onBlur}
      maxLength={50}
      multiline={multiline}
      autoCapitalize="none"
      autoCorrect={false}
      returnKeyType="done"
    />
  );
};

Input.defaultProps = {
  onSubmitEditing: () => {},
  onBlur: () => {},
  onValidationError: () => {},
  required: false,
  multiline: false,
};

Input.propTypes = {
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChangeText: PropTypes.func.isRequired,
  onSubmitEditing: PropTypes.func,
  onBlur: PropTypes.func,
  onValidationError: PropTypes.func,
  required: PropTypes.bool,
  multiline: PropTypes.bool,
};

export default Input;
