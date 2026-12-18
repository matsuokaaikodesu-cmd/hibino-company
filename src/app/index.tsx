import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Notice = {
  id: string;
  icon: string;
  title: string;
  detail: string;
  count: number;
};

const notices: Notice[] = [
  { id: 'message', icon: '💬', title: '社員からのメッセージ', detail: '新しいメッセージが届いています。', count: 1 },
  { id: 'calendar', icon: '📅', title: '予定のお知らせ', detail: '今日の予定を確認しましょう。', count: 2 },
  { id: 'task', icon: '☑️', title: 'タスクのお知らせ', detail: '今日のタスクを確認しましょう。', count: 1 },
  { id: 'mail', icon: '✉️', title: '会社からのお知らせ', detail: '新しいお知らせがあります。', count: 1 },
];

const initialTasks = [
  '企画資料を作る',
  '経費の確認',
  'Webサイトの更新',
  'メールを確認する',
];

const staff = [
  { name: '社員 A', color: '#F3A99B', desk: 'pink' },
  { name: '社員 B', color: '#F5C842', desk: 'yellow' },
  { name: '社員 C', color: '#A9C9D2', desk: 'blue' },
  { name: '社員 D', color: '#D9D98C', desk: 'green' },
];

function Employee({ color, name }: { color: string; name: string }) {
  return (
    <View style={styles.employeeWrap}>
      <View style={[styles.employee, { backgroundColor: color }]}>
        <Text style={styles.face}>•  •</Text>
        <Text style={styles.smile}>⌣</Text>
      </View>
      <Text style={styles.employeeName}>{name}</Text>
    </View>
  );
}

function Desk({ vacant = false }: { vacant?: boolean }) {
  return (
    <View style={[styles.desk, vacant && styles.vacantDesk]}>
      {vacant ? (
        <Text style={styles.vacantText}>空席</Text>
      ) : (
        <View style={styles.deskItems}>
          <View style={styles.monitor}><View style={styles.monitorStand} /></View>
          <View style={styles.deskPaper} />
        </View>
      )}
      <View style={styles.deskDrawer} />
      <View style={styles.chair}><View style={styles.chairBack} /></View>
    </View>
  );
}

export default function HomeScreen() {
  const [flipped, setFlipped] = useState(false);
  const [tasks, setTasks] = useState(initialTasks.map((title) => ({ title, done: false })));
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [activeTab, setActiveTab] = useState('ホーム');
  const [showSettings, setShowSettings] = useState(false);

  const toggleTask = (index: number) => {
    setTasks((current) => current.map((task, i) => i === index ? { ...task, done: !task.done } : task));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9E9" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* 壁掛けテレビ：メッセージとお知らせはオフィスとは別のデジタル画面 */}
        <View style={styles.tvFrame}>
          <View style={styles.tvScreen}>
            <View style={styles.tvTopRow}>
              <View style={styles.secretaryRow}>
                <View style={styles.secretaryAvatar}><Text style={styles.avatarFace}>•ᴗ•</Text></View>
                <View style={styles.greetingBubble}>
                  <Text style={styles.greeting}>おはようございます、社長！</Text>
                </View>
              </View>
              <Pressable style={styles.settingsButton} onPress={() => setShowSettings(true)}>
                <Text style={styles.settingsIcon}>⚙</Text>
              </Pressable>
            </View>
            <View style={styles.noticePanel}>
              <Text style={styles.noticeHeading}>お知らせ</Text>
              {notices.map((notice) => (
                <Pressable key={notice.id} style={styles.noticeButton} onPress={() => setSelectedNotice(notice)}>
                  <Text style={styles.noticeIcon}>{notice.icon}</Text>
                  {notice.count > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{notice.count}</Text></View>}
                </Pressable>
              ))}
            </View>
          </View>
          <View style={styles.tvStand} />
        </View>

        {/* オフィスの壁にあるホワイトボード */}
        <View style={styles.office}>
          <View style={styles.whiteboardFrame}>
            <View style={styles.whiteboard}>
              {!flipped ? (
                <>
                  <Text style={styles.boardTitle}>今日のスケジュール</Text>
                  <View style={styles.scheduleRow}><Text style={styles.scheduleTime}>10:00</Text><Text style={styles.scheduleText}>企画会議</Text></View>
                  <View style={styles.scheduleRow}><Text style={styles.scheduleTime}>14:00</Text><Text style={styles.scheduleText}>打ち合わせ</Text></View>
                  <View style={styles.boardDivider} />
                  <Text style={styles.boardTitle}>今日のタスク</Text>
                  {tasks.slice(0, 4).map((task, index) => (
                    <Pressable key={task.title} style={styles.taskRow} onPress={() => toggleTask(index)}>
                      <View style={[styles.checkbox, task.done && styles.checkboxDone]}>{task.done && <Text style={styles.checkmark}>✓</Text>}</View>
                      <Text style={[styles.taskText, task.done && styles.taskDone]}>{task.title}</Text>
                    </Pressable>
                  ))}
                </>
              ) : (
                <>
                  <Text style={styles.boardTitle}>その他のタスク</Text>
                  <Text style={styles.backBoardHint}>日付が決まっていないタスク</Text>
                  {['部屋を片付ける', '書類を整理する', '買い物リストを作る'].map((item, index) => (
                    <View key={item} style={styles.otherTaskRow}><Text style={styles.otherTaskNumber}>{index + 1}</Text><Text style={styles.taskText}>{item}</Text></View>
                  ))}
                  <Text style={styles.backBoardHint}>追加した順に表示</Text>
                </>
              )}
            </View>
            <Pressable style={styles.flipButton} onPress={() => setFlipped((value) => !value)}>
              <Text style={styles.flipButtonText}>{flipped ? '↶ 表面に戻す' : '↻ 裏返してその他のタスク'}</Text>
            </Pressable>
          </View>

          {/* 社員たちが働くジオラマ空間 */}
          <View style={styles.officeWall}>
            <View style={styles.window}><View style={styles.windowShine} /></View>
            <View style={styles.shelf}><Text style={styles.shelfBooks}>▮ ▮ ▮</Text></View>
            <View style={styles.staffRow}>
              {staff.map((person) => <Employee key={person.name} color={person.color} name={person.name} />)}
            </View>
            <View style={styles.desksRow}>
              <Desk /><Desk /><Desk /><Desk />
            </View>
            <View style={styles.emptyDesksRow}>
              <Desk vacant /><Desk vacant /><Desk vacant />
            </View>
            <View style={styles.floorLine} />
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        {[
          { label: 'ホーム', icon: '⌂' },
          { label: 'カレンダー', icon: '▦' },
          { label: '記録', icon: '＋' },
          { label: '社員', icon: '♙♙' },
          { label: 'あしあと', icon: '♧' },
        ].map((item) => (
          <Pressable key={item.label} style={[styles.navItem, activeTab === item.label && styles.navItemActive]} onPress={() => setActiveTab(item.label)}>
            <Text style={[styles.navIcon, activeTab === item.label && styles.navIconActive]}>{item.icon}</Text>
            <Text style={[styles.navLabel, activeTab === item.label && styles.navLabelActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>

      <Modal transparent visible={!!selectedNotice} animationType="fade" onRequestClose={() => setSelectedNotice(null)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setSelectedNotice(null)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{selectedNotice?.title}</Text>
            <Text style={styles.modalText}>{selectedNotice?.detail}</Text>
            <Text style={styles.modalClose}>閉じる</Text>
          </View>
        </Pressable>
      </Modal>

      <Modal transparent visible={showSettings} animationType="fade" onRequestClose={() => setShowSettings(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setShowSettings(false)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>設定</Text>
            <Text style={styles.modalText}>ホーム画面の試作品です。</Text>
            <Text style={styles.modalClose}>閉じる</Text>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF9E9' },
  scrollContent: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 18 },
  tvFrame: { marginHorizontal: 2, marginBottom: 18, padding: 7, backgroundColor: '#4A4037', borderRadius: 16, shadowColor: '#6B5034', shadowOpacity: 0.2, shadowRadius: 7, elevation: 4 },
  tvScreen: { backgroundColor: '#FDF5E5', borderRadius: 10, padding: 12, borderWidth: 2, borderColor: '#D9C6A3' },
  tvTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  secretaryRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  secretaryAvatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#F3B49E', borderWidth: 3, borderColor: '#E7C99D', alignItems: 'center', justifyContent: 'center' },
  avatarFace: { color: '#704F3A', fontSize: 16, fontWeight: '700' },
  greetingBubble: { flex: 1, backgroundColor: '#FFFDF7', borderWidth: 1.5, borderColor: '#E9CDA4', borderRadius: 18, paddingVertical: 13, paddingHorizontal: 12 },
  greeting: { color: '#725238', fontSize: 14, fontWeight: '700', textAlign: 'center' },
  settingsButton: { width: 38, alignItems: 'center', justifyContent: 'center', marginLeft: 5 },
  settingsIcon: { color: '#725238', fontSize: 27 },
  noticePanel: { marginTop: 12, backgroundColor: '#FFF8E9', borderColor: '#E9D2AC', borderWidth: 1.5, borderRadius: 18, paddingVertical: 8, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  noticeHeading: { color: '#8A6845', fontSize: 13, fontWeight: '700', marginHorizontal: 4 },
  noticeButton: { width: 38, height: 38, borderRadius: 20, backgroundColor: '#FFFCF5', borderWidth: 1.5, borderColor: '#C7A77D', alignItems: 'center', justifyContent: 'center' },
  noticeIcon: { fontSize: 17 },
  badge: { position: 'absolute', top: -5, right: -3, minWidth: 17, height: 17, borderRadius: 9, backgroundColor: '#F05A43', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  badgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  tvStand: { alignSelf: 'center', width: 62, height: 6, backgroundColor: '#55483C', borderBottomLeftRadius: 5, borderBottomRightRadius: 5 },
  office: { backgroundColor: '#F7E8CB', borderWidth: 2, borderColor: '#D7AD70', borderRadius: 8, padding: 8, overflow: 'hidden', minHeight: 570 },
  whiteboardFrame: { backgroundColor: '#D8A65F', borderRadius: 7, padding: 6, borderWidth: 1.5, borderColor: '#B98243' },
  whiteboard: { backgroundColor: '#FFFCF4', borderRadius: 3, padding: 14, minHeight: 250, borderWidth: 1, borderColor: '#E6D5B8' },
  boardTitle: { color: '#6D5138', fontSize: 16, fontWeight: '800', marginBottom: 8 },
  scheduleRow: { flexDirection: 'row', marginLeft: 14, marginBottom: 6 },
  scheduleTime: { color: '#8A6845', width: 68, fontSize: 14, fontWeight: '700' },
  scheduleText: { color: '#6D5138', fontSize: 14, fontWeight: '600' },
  boardDivider: { height: 1.5, backgroundColor: '#EAD9BD', marginVertical: 10 },
  taskRow: { flexDirection: 'row', alignItems: 'center', marginLeft: 10, marginBottom: 7 },
  checkbox: { width: 19, height: 19, borderRadius: 5, borderWidth: 2, borderColor: '#D5B68A', marginRight: 10, alignItems: 'center', justifyContent: 'center' },
  checkboxDone: { backgroundColor: '#B88A55', borderColor: '#B88A55' },
  checkmark: { color: '#FFFFFF', fontSize: 13, fontWeight: '800', lineHeight: 16 },
  taskText: { color: '#6D5138', fontSize: 13, fontWeight: '600' },
  taskDone: { textDecorationLine: 'line-through', color: '#B7A58F' },
  backBoardHint: { color: '#A88B6A', fontSize: 12, marginBottom: 14 },
  otherTaskRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 13 },
  otherTaskNumber: { color: '#A47B4E', fontWeight: '800', marginRight: 12 },
  flipButton: { alignSelf: 'flex-end', backgroundColor: '#FFF0C9', borderColor: '#E1BD7C', borderWidth: 1.5, borderRadius: 12, paddingVertical: 7, paddingHorizontal: 12, marginTop: 6 },
  flipButtonText: { color: '#795A37', fontSize: 11, fontWeight: '700' },
  officeWall: { flex: 1, paddingTop: 25, paddingHorizontal: 5, minHeight: 295, backgroundColor: '#F5E5C7' },
  window: { position: 'absolute', left: -2, top: 28, width: 36, height: 105, backgroundColor: '#D9EAF0', borderWidth: 4, borderColor: '#D4B17C' },
  windowShine: { flex: 1, borderLeftWidth: 2, borderColor: '#FFFFFF', marginLeft: 8 },
  shelf: { position: 'absolute', right: -3, top: 70, width: 34, height: 75, backgroundColor: '#D9B47D', borderWidth: 2, borderColor: '#B98A52', justifyContent: 'center', alignItems: 'center' },
  shelfBooks: { color: '#7897A1', fontSize: 13 },
  staffRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', paddingHorizontal: 4 },
  employeeWrap: { alignItems: 'center', width: '23%' },
  employee: { width: 47, height: 54, borderRadius: 24, borderBottomLeftRadius: 15, borderBottomRightRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: '#D4B58B' },
  face: { color: '#684F3A', fontSize: 11, letterSpacing: 3, marginTop: 6 },
  smile: { color: '#684F3A', fontSize: 14, lineHeight: 15 },
  employeeName: { color: '#876746', fontSize: 9, marginTop: 3 },
  desksRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: -2 },
  desk: { width: '23%', height: 72, backgroundColor: '#E9BD7B', borderWidth: 1.5, borderColor: '#B7834A', alignItems: 'center', justifyContent: 'flex-start', paddingTop: 6, marginBottom: 20 },
  deskItems: { width: '100%', flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center' },
  monitor: { width: 25, height: 19, backgroundColor: '#B9C4C3', borderWidth: 2, borderColor: '#8A8277', borderRadius: 2 },
  monitorStand: { width: 7, height: 5, backgroundColor: '#8A8277', alignSelf: 'center', marginTop: 17 },
  deskPaper: { width: 12, height: 8, backgroundColor: '#FFF9E9' },
  deskDrawer: { position: 'absolute', right: 2, bottom: 0, width: 13, height: 17, borderLeftWidth: 1, borderColor: '#B7834A' },
  chair: { position: 'absolute', bottom: -18, width: 27, height: 18, borderRadius: 8, backgroundColor: '#8B9291', alignItems: 'center' },
  chairBack: { position: 'absolute', top: -9, width: 25, height: 13, borderRadius: 7, backgroundColor: '#9BA3A1', borderWidth: 1, borderColor: '#737C7B' },
  emptyDesksRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 5, paddingHorizontal: 10 },
  vacantDesk: { width: '29%', height: 65, backgroundColor: '#F0D5A9', borderStyle: 'dashed', borderColor: '#BDA17D' },
  vacantText: { color: '#806346', fontSize: 13, fontWeight: '800', marginTop: 10 },
  floorLine: { height: 1, backgroundColor: '#E0C59C', marginTop: 6 },
  bottomNav: { flexDirection: 'row', backgroundColor: '#FFFDF7', borderTopWidth: 1, borderTopColor: '#EAD9BD', paddingTop: 7, paddingBottom: 5, paddingHorizontal: 5 },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 5, borderRadius: 14 },
  navItemActive: { backgroundColor: '#F9DE7C' },
  navIcon: { color: '#806246', fontSize: 23, height: 27, fontWeight: '700' },
  navIconActive: { color: '#65482F' },
  navLabel: { color: '#806246', fontSize: 10, fontWeight: '600', marginTop: 1 },
  navLabelActive: { color: '#65482F', fontWeight: '800' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(55, 39, 23, 0.35)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  modalCard: { width: '100%', maxWidth: 320, backgroundColor: '#FFF9E9', borderRadius: 20, borderWidth: 2, borderColor: '#E5C58D', padding: 22, alignItems: 'center' },
  modalTitle: { color: '#6D5138', fontSize: 17, fontWeight: '800', marginBottom: 10 },
  modalText: { color: '#806246', fontSize: 14, textAlign: 'center', lineHeight: 22 },
  modalClose: { color: '#A8793E', fontSize: 13, fontWeight: '800', marginTop: 20 },
});
