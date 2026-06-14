import React from 'react';
import {
  DimensionValue,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { C, SHADOW } from '../theme/colors';
import { satoshi } from '../theme/typography';
import { Icon } from './Icon';

export function ModalSheet({
  title,
  onClose,
  children,
  maxHeight = '78%',
  visible = true,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  maxHeight?: DimensionValue;
  visible?: boolean;
}) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={[styles.sheet, { maxHeight }]} onPress={(e) => e.stopPropagation()}>
          <View style={styles.handleRow}>
            <View style={styles.handle} />
          </View>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{title}</Text>
            <Pressable onPress={onClose} style={styles.closeBtn} hitSlop={6}>
              <Icon name="close" size={16} color={C.mute} />
            </Pressable>
          </View>
          <View style={styles.content}>{children}</View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: C.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    ...SHADOW.sheet,
  },
  handleRow: { alignItems: 'center', paddingTop: 12 },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: C.lineStrong },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
  },
  title: { flex: 1, ...satoshi('700'), fontSize: 17, color: C.inkBlack },
  closeBtn: {
    backgroundColor: C.mist,
    width: 28,
    height: 28,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flexShrink: 1 },
});
