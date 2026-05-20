import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SUBJECTS } from '../theme';
import { SubjectKey } from '../types';

interface SubjectChipProps {
  subjectKey: SubjectKey;
}

export function SubjectChip({ subjectKey }: SubjectChipProps) {
  const s = SUBJECTS[subjectKey] ?? SUBJECTS.aviso;
  return (
    <View style={[styles.chip, { backgroundColor: s.soft }]}>
      <Text style={[styles.label, { color: s.color }]}>{s.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 11,
    fontFamily: 'PlusJakartaSans_700Bold',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
});
