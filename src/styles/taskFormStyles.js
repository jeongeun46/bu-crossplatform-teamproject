import { StyleSheet } from 'react-native';
import { commonStyles } from './commonStyles';
import { colors, priorityColors, radii, spacing } from './theme';

const fieldSurface = {
  backgroundColor: colors.surface,
  borderRadius: radii.field,
};

export const taskFormStyles = StyleSheet.create({
  header: {
    ...commonStyles.screenInsets,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  headerSide: {
    flexBasis: 0,
    flexGrow: 1,
  },
  headerTitle: {
    flexShrink: 1,
    maxWidth: '60%',
    color: colors.text,
    fontSize: 18,
    fontWeight: '500',
    textAlign: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    borderRadius: radii.round,
    backgroundColor: colors.neutralControl,
  },
  saveButton: {
    minHeight: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingEnd: spacing.sm,
  },
  saveLabel: {
    ...commonStyles.actionLabel,
    color: colors.accent,
  },
  fields: {
    ...commonStyles.screenInsets,
    gap: 10,
    paddingVertical: 10,
  },
  field: {
    ...fieldSurface,
    minHeight: 47,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 15,
  },
  memoField: {
    minHeight: 140,
    alignItems: 'flex-start',
  },
  fieldText: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
  },
  input: {
    padding: 0,
  },
  memoInput: {
    alignSelf: 'stretch',
    textAlignVertical: 'top',
  },
  priorityGroup: {
    ...fieldSurface,
    gap: spacing.md,
    padding: spacing.md,
  },
  priorityLabel: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  priorityOptions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  priorityOption: {
    flex: 1,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    borderRadius: radii.option,
  },
  priorityOptionEdit: {
    minHeight: 40,
  },
  priorityOptionLabel: {
    color: colors.mutedText,
    fontSize: 14,
    fontWeight: '500',
  },
  priorityOptionLabelSelected: {
    color: colors.text,
  },
  deleteArea: {
    ...commonStyles.screenInsets,
    marginTop: 'auto',
    paddingBottom: spacing.screen,
  },
  deleteButton: {
    ...fieldSurface,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  deleteLabel: {
    color: colors.text,
    fontSize: 16,
  },
});

export const selectedPriorityStyles = StyleSheet.create({
  high: { backgroundColor: priorityColors.high },
  normal: { backgroundColor: priorityColors.normal },
  low: { backgroundColor: priorityColors.low },
});
