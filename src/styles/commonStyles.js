import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export const commonStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenInsets: {
    paddingHorizontal: spacing.screen,
  },
  actionLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
});
