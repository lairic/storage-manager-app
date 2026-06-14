/* Screen 07 — Lead Detail. */
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, Card, Icon, QBtn, SectionLabel, StatusBadge } from '../components';
import { leads } from '../data/mockData';
import type { TenantNote } from '../data/types';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type LeadRoute = RouteProp<RootStackParamList, 'LeadDetail'>;

export function LeadDetailScreen() {
  const navigation = useNavigation<Nav>();
  const { params } = useRoute<LeadRoute>();
  const lead = leads.find((l) => l.id === params?.leadId) || leads[0];

  const [noteText, setNoteText] = useState('');
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [notes, setNotes] = useState<TenantNote[]>([
    { text: 'Left voicemail, no answer', date: 'Jun 12', user: 'R. Lee' },
  ]);

  const addNote = () => {
    if (!noteText.trim()) return;
    setNotes((n) => [{ text: noteText, date: 'Jun 14', user: 'R. Lee' }, ...n]);
    setNoteText('');
    setShowNoteInput(false);
  };

  const overdue = lead.status === 'overdue';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Lead" showBack onBack={() => navigation.goBack()} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Hero */}
        <Card style={styles.hero}>
          <View style={styles.heroTop}>
            <StatusBadge status={lead.status} />
            <Text style={styles.heroKicker}>Lead</Text>
          </View>
          <Text style={styles.heroName}>{lead.name}</Text>
          <Text style={styles.heroMeta}>
            {lead.size} unit · {lead.source} · Received {lead.date}
          </Text>
          {overdue && (
            <View style={styles.heroWarn}>
              <Icon name="warning" size={14} color="#FCA5A5" />
              <Text style={styles.heroWarnText}>Follow-up overdue</Text>
            </View>
          )}
        </Card>

        {/* Contact */}
        <SectionLabel>Contact</SectionLabel>
        <Card>
          <View style={styles.contactRow}>
            <Icon name="phone" size={15} color={C.mute} />
            <Text style={styles.contactText}>{lead.phone}</Text>
          </View>
          <View style={styles.actions}>
            <QBtn icon="phone" label="Call" onPress={() => {}} primary />
            <QBtn icon="sms" label="Text" onPress={() => {}} />
            <QBtn icon="mail" label="Email" onPress={() => {}} />
          </View>
        </Card>

        {/* Follow-up */}
        <SectionLabel>Follow-up Status</SectionLabel>
        <Card>
          <View style={[styles.kvRow, { marginBottom: 10 }]}>
            <Text style={styles.kvKey}>Status</Text>
            <StatusBadge status={lead.status} />
          </View>
          <View style={styles.kvRow}>
            <Text style={styles.kvKey}>Assigned to</Text>
            <Text style={styles.kvVal}>Unassigned</Text>
          </View>
          <View style={{ marginTop: 12 }}>
            <QBtn label="Mark Contacted" onPress={() => {}} primary />
          </View>
        </Card>

        {/* Notes */}
        <SectionLabel
          action={showNoteInput ? 'Cancel' : '+ Log Note'}
          onAction={() => setShowNoteInput((v) => !v)}
        >
          Notes
        </SectionLabel>
        <Card style={{ marginBottom: 20 }}>
          {showNoteInput && (
            <View style={{ marginBottom: 12 }}>
              <TextInput
                value={noteText}
                onChangeText={setNoteText}
                placeholder="Add a follow-up note…"
                placeholderTextColor={C.mute}
                multiline
                style={styles.noteInput}
              />
              <QBtn label="Save Note" onPress={addNote} primary />
            </View>
          )}
          {notes.length === 0 && !showNoteInput && <Text style={styles.emptyNote}>No notes yet</Text>}
          {notes.map((n, i) => (
            <View key={i} style={[styles.noteRow, { borderBottomWidth: i < notes.length - 1 ? 1 : 0 }]}>
              <Text style={styles.noteText}>{n.text}</Text>
              <Text style={styles.noteMeta}>
                {n.date} · {n.user}
              </Text>
            </View>
          ))}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  scroll: { flex: 1 },
  content: { padding: 12 },

  hero: { backgroundColor: C.indigo, borderColor: 'transparent', marginBottom: 16 },
  heroTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 },
  heroKicker: {
    fontFamily: FF.poppinsSemiBold,
    fontSize: 11,
    color: 'rgba(255,255,255,0.45)',
    textTransform: 'uppercase',
    letterSpacing: 0.66,
  },
  heroName: { ...satoshi('700'), fontSize: 22, color: C.white, marginBottom: 4 },
  heroMeta: { fontFamily: FF.poppinsRegular, fontSize: 13, color: 'rgba(255,255,255,0.55)' },
  heroWarn: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(220,38,38,0.15)',
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  heroWarnText: { fontFamily: FF.poppinsSemiBold, fontSize: 12, color: '#FCA5A5' },

  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  contactText: { ...satoshi('400'), fontSize: 14, color: C.slate },
  actions: { flexDirection: 'row', gap: 8 },

  kvRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  kvKey: { ...satoshi('400'), fontSize: 14, color: C.mute },
  kvVal: { ...satoshi('400'), fontSize: 14, color: C.inkBlack },

  noteInput: {
    height: 72,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    ...satoshi('400'),
    fontSize: 14,
    color: C.inkBlack,
    textAlignVertical: 'top',
    marginBottom: 8,
  },
  emptyNote: { ...satoshi('400'), fontSize: 14, color: C.mute, textAlign: 'center', paddingVertical: 8 },
  noteRow: { paddingVertical: 10, borderBottomColor: C.line },
  noteText: { ...satoshi('400'), fontSize: 14, color: C.slate },
  noteMeta: { fontFamily: FF.poppinsRegular, fontSize: 11, color: C.mute, marginTop: 3 },
});
