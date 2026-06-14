/* Screen 05 — Tenant Detail. */
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppHeader,
  Card,
  Divider,
  Icon,
  QBtn,
  SectionLabel,
  StatusBadge,
  type IconName,
} from '../components';
import { activityLog, tenants } from '../data/mockData';
import type { TenantDoc, TenantNote, TenantUnit } from '../data/types';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type DetailRoute = RouteProp<RootStackParamList, 'TenantDetail'>;

/* ── Unit card ── */
function UnitCard({ unit: u }: { unit: TenantUnit }) {
  const balColor = u.balance > 0 ? C.red : C.green;
  const accessIcon: IconName = u.accessStatus === 'active' ? 'unlock' : 'lock';
  const accessColor = u.accessStatus === 'active' ? C.green : C.red;
  return (
    <Card>
      <View style={styles.unitHeader}>
        <View>
          <Text style={styles.unitNumber}>{u.number}</Text>
          <Text style={styles.unitSize}>{u.size} · ${u.rate}/mo</Text>
        </View>
        <StatusBadge status={u.status} />
      </View>

      <Divider />

      <View style={styles.unitMidRow}>
        <View>
          <Text style={[styles.unitBalance, { color: balColor }]}>
            {u.balance > 0 ? `$${u.balance}.00 due` : '$0.00 — current'}
          </Text>
          {!!u.daysPastDue && <Text style={styles.pastDue}>{u.daysPastDue}d past due</Text>}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <View style={styles.autopayRow}>
            <View style={[styles.miniDot, { backgroundColor: u.autopay ? C.green : C.orange }]} />
            <Text style={[styles.autopayText, { color: u.autopay ? C.green : C.orange }]}>
              {u.autopay ? 'Autopay on' : 'No autopay'}
            </Text>
          </View>
          {u.autopay && !!u.autpayCard && <Text style={styles.cardLine}>{u.autpayCard}</Text>}
        </View>
      </View>

      <Divider />

      <View style={styles.unitBottomRow}>
        <View style={styles.accessRow}>
          <Icon name={accessIcon} size={14} color={accessColor} />
          <Text style={[styles.accessText, { color: accessColor }]}>
            {u.accessStatus === 'active' ? 'Access active' : 'Gate locked'}
          </Text>
          <Text style={styles.codeText}>· code {u.gateCode}</Text>
        </View>
        <Text style={styles.codeText}>In {u.movedIn.split(',')[0]}</Text>
      </View>
    </Card>
  );
}

/* ── Document row ── */
const DOC_ICONS: Record<TenantDoc['type'], IconName> = {
  lease: 'tasks',
  id: 'person',
  insurance: 'check',
  lien: 'warning',
  other: 'note',
};
const DOC_FG: Record<TenantDoc['type'], string> = {
  lease: C.blue,
  id: C.teal,
  insurance: C.green,
  lien: C.red,
  other: C.slate,
};
const DOC_BG: Record<TenantDoc['type'], string> = {
  lease: C.blueSoft,
  id: C.tealSoft,
  insurance: C.greenSoft,
  lien: C.redSoft,
  other: C.graySoft,
};

function DocumentRow({ doc, isLast }: { doc: TenantDoc; isLast: boolean }) {
  return (
    <View style={[styles.docRow, { borderBottomWidth: isLast ? 0 : 1 }]}>
      <View style={[styles.docIcon, { backgroundColor: DOC_BG[doc.type] }]}>
        <Icon name={DOC_ICONS[doc.type]} size={16} color={DOC_FG[doc.type]} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.docName}>{doc.name}</Text>
        <Text style={styles.docDate}>{doc.date}</Text>
      </View>
      <Icon name="chevR" size={16} color={C.mute} />
    </View>
  );
}

/* ── Screen ── */
export function TenantDetailScreen() {
  const navigation = useNavigation<Nav>();
  const { params } = useRoute<DetailRoute>();
  const t = tenants.find((x) => x.id === params?.tenantId) || tenants[0];

  const [noteText, setNoteText] = useState('');
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [notes, setNotes] = useState<TenantNote[]>(t.notes || []);

  const addNote = () => {
    if (!noteText.trim()) return;
    setNotes((n) => [{ text: noteText, date: 'Jun 14, 2026', user: 'R. Lee' }, ...n]);
    setNoteText('');
    setShowNoteInput(false);
  };

  const totalBal = t.totalBalance || 0;
  const multiUnit = t.units.length > 1;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader
        title={t.name}
        showBack
        onBack={() => navigation.goBack()}
        onSearch={() => navigation.navigate('Main', { screen: 'Tenants' })}
        onBell={() => {}}
        badgeCount={3}
      />
      <ScrollView style={styles.scroll}>
        {/* Identity */}
        <View style={styles.identity}>
          <View style={styles.identityTop}>
            <View style={styles.bigAvatar}>
              <Text style={styles.bigAvatarText}>{t.initials}</Text>
            </View>
            <View>
              <Text style={styles.identityName}>{t.name}</Text>
              <View style={{ marginTop: 4 }}>
                <StatusBadge status={t.status} size="lg" />
              </View>
            </View>
          </View>
          <View style={styles.contactCol}>
            <View style={styles.contactRow}>
              <Icon name="phone" size={15} color={C.mute} />
              <Text style={styles.contactText}>{t.phone}</Text>
            </View>
            <View style={styles.contactRow}>
              <Icon name="mail" size={15} color={C.mute} />
              <Text style={styles.contactText}>{t.email}</Text>
            </View>
          </View>
          <View style={styles.actionRow}>
            <QBtn icon="phone" label="Call" onPress={() => {}} />
            <QBtn icon="sms" label="Text" onPress={() => {}} />
            <QBtn icon="mail" label="Email" onPress={() => {}} />
          </View>
        </View>

        <View style={styles.body}>
          {/* Balance */}
          <SectionLabel>Balance</SectionLabel>
          <Card>
            <Text style={[styles.totalBal, { color: totalBal > 0 ? C.red : C.green }]}>
              {totalBal > 0 ? `$${totalBal}.00 due` : '$0.00 — all current'}
            </Text>
            {multiUnit && <Text style={styles.acrossUnits}>Across {t.units.length} units</Text>}
            <View style={styles.balActions}>
              <QBtn icon="pay" label="Take Payment" onPress={() => {}} primary />
              <QBtn label="Send Link" onPress={() => {}} />
            </View>
          </Card>

          {/* Units */}
          <SectionLabel>{multiUnit ? `Units (${t.units.length})` : 'Unit'}</SectionLabel>
          {t.units.map((u) => (
            <UnitCard key={u.id} unit={u} />
          ))}

          {/* Documents */}
          <SectionLabel action="+ Upload" onAction={() => {}}>
            {`Documents (${t.documents.length})`}
          </SectionLabel>
          <Card>
            {t.documents.length === 0 && <Text style={styles.emptyLine}>No documents on file</Text>}
            {t.documents.map((doc, i) => (
              <DocumentRow key={i} doc={doc} isLast={i === t.documents.length - 1} />
            ))}
          </Card>

          {/* Notes */}
          <SectionLabel
            action={showNoteInput ? 'Cancel' : '+ Add Note'}
            onAction={() => setShowNoteInput((v) => !v)}
          >
            {notes.length > 0 ? `Notes (${notes.length})` : 'Notes'}
          </SectionLabel>
          <Card>
            {showNoteInput && (
              <View style={{ marginBottom: 12 }}>
                <TextInput
                  value={noteText}
                  onChangeText={setNoteText}
                  placeholder="Add a note…"
                  placeholderTextColor={C.mute}
                  multiline
                  style={styles.noteInput}
                />
                <QBtn label="Save Note" onPress={addNote} primary />
              </View>
            )}
            {notes.length === 0 && !showNoteInput && <Text style={styles.emptyLine}>No notes yet</Text>}
            {notes.map((n, i) => (
              <View
                key={i}
                style={[styles.noteRow, { borderBottomWidth: i < notes.length - 1 ? 1 : 0 }]}
              >
                <Text style={styles.noteText}>{n.text}</Text>
                <Text style={styles.noteMeta}>
                  {n.date} · {n.user}
                </Text>
              </View>
            ))}
          </Card>

          {/* Activity */}
          <SectionLabel>Recent Activity</SectionLabel>
          <Card style={{ marginBottom: 24 }}>
            {activityLog.map((a, i) => (
              <View
                key={i}
                style={[styles.activityRow, { borderBottomWidth: i < activityLog.length - 1 ? 1 : 0 }]}
              >
                <View style={styles.activityIcon}>
                  <Icon name={a.icon as IconName} size={14} color={C.slate} />
                </View>
                <View>
                  <Text style={styles.activityEvent}>{a.event}</Text>
                  <Text style={styles.activityDate}>{a.date}</Text>
                </View>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  scroll: { flex: 1 },

  identity: {
    backgroundColor: C.white,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
    marginBottom: 8,
  },
  identityTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  bigAvatar: {
    width: 46,
    height: 46,
    borderRadius: 99,
    backgroundColor: C.indigo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigAvatarText: { fontFamily: FF.poppinsBold, fontSize: 15, color: C.white },
  identityName: { ...satoshi('700'), fontSize: 18, color: C.inkBlack },
  contactCol: { gap: 5, marginBottom: 14 },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  contactText: { ...satoshi('400'), fontSize: 14, color: C.slate },
  actionRow: { flexDirection: 'row', gap: 8 },

  body: { paddingHorizontal: 12 },

  totalBal: { fontFamily: FF.poppinsBold, fontSize: 26, marginBottom: 4 },
  acrossUnits: { ...satoshi('400'), fontSize: 13, color: C.mute, marginBottom: 12 },
  balActions: { flexDirection: 'row', gap: 8, marginTop: 12 },

  unitHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 },
  unitNumber: { fontFamily: FF.poppinsBold, fontSize: 18, color: C.inkBlack },
  unitSize: { ...satoshi('400'), fontSize: 13, color: C.mute, marginTop: 3 },
  unitMidRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, paddingBottom: 8 },
  unitBalance: { fontFamily: FF.poppinsBold, fontSize: 16 },
  pastDue: { fontFamily: FF.poppinsSemiBold, fontSize: 11, color: C.orange, marginTop: 2 },
  autopayRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  miniDot: { width: 7, height: 7, borderRadius: 4 },
  autopayText: { fontFamily: FF.poppinsSemiBold, fontSize: 12 },
  cardLine: { fontFamily: FF.poppinsRegular, fontSize: 11, color: C.mute, marginTop: 2 },
  unitBottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8 },
  accessRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  accessText: { ...satoshi('500'), fontSize: 13 },
  codeText: { fontFamily: FF.poppinsRegular, fontSize: 11, color: C.mute },

  docRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11, borderBottomColor: C.line },
  docIcon: { width: 34, height: 34, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  docName: { ...satoshi('500'), fontSize: 14, color: C.inkBlack },
  docDate: { fontFamily: FF.poppinsRegular, fontSize: 11, color: C.mute, marginTop: 1 },

  emptyLine: { ...satoshi('400'), fontSize: 14, color: C.mute, paddingVertical: 4 },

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
  noteRow: { paddingVertical: 10, borderBottomColor: C.line },
  noteText: { ...satoshi('400'), fontSize: 14, color: C.slate, lineHeight: 21 },
  noteMeta: { fontFamily: FF.poppinsRegular, fontSize: 11, color: C.mute, marginTop: 4 },

  activityRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 9, borderBottomColor: C.line },
  activityIcon: { width: 28, height: 28, borderRadius: 99, backgroundColor: C.mist, alignItems: 'center', justifyContent: 'center' },
  activityEvent: { ...satoshi('400'), fontSize: 14, color: C.inkBlack },
  activityDate: { fontFamily: FF.poppinsRegular, fontSize: 11, color: C.mute },
});
