import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SUBJECTS } from '../theme';
import { SubjectKey } from '../types';

interface SubjectPickerProps {
  value: SubjectKey;
  onChange: (key: SubjectKey) => void;
}

export function SubjectPicker({ value, onChange }: SubjectPickerProps) {
  return (
    <View>
      <Text style={styles.label}>Matéria</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
        <View style={styles.row}>
          {(Object.keys(SUBJECTS) as SubjectKey[]).map((key) => {
            const s = SUBJECTS[key];
            const active = value === key;
            return (
              <Pressable
                key={key}
                onPress={() => onChange(key)}
                style={[
                  styles.chip,
                  { borderColor: active ? s.color : '#E4E0F5' },
                  active && { backgroundColor: s.soft },
                ]}
              >
                <Text style={[styles.chipLabel, { color: active ? s.color : '#9C99BE' }]}>
                  {s.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 13, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#66638A', paddingLeft: 4 },
  row: { flexDirection: 'row', gap: 8, paddingBottom: 4 },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  chipLabel: {
    fontSize: 12,
    fontFamily: 'PlusJakartaSans_700Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
});
