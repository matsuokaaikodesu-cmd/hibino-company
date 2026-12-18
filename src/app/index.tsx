import { useState } from 'react';
import {
  Modal,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Notice = { id: string; title: string; detail: string; count: number };

const notices: Notice[] = [
  { id: '1', title: '社長補佐からのお知らせ', detail: '今日の予定を確認しました。', count: 1 },
  { id: '2', title: '健康管理部からのお知らせ', detail: '体調記録について確認したいことがあります。', count: 2 },
  { id: '3', title: '経理部からのお知らせ', detail: '確認が必要な項目があります。', count: 1 },
  { id: '4', title: 'システム開発部からのお知らせ', detail: '開発の進捗を更新しました。', count: 1 },
];

const staff = [
  { name: '社長補佐', color: '#F3A99B' },
  { name: '健康管理', color: '#F5C842' },
  { name: '経理', color: '#A9C9D2' },
  { name: 'システム', color: '#D9D98C' },
];

const todayTasks = ['企画資料を作る', '経費の確認', 'Webサイトの更新', 'メールを確認する'];
const otherTasks = ['部屋を片付ける', '書類を整理する', '買い物リストを作る'];

function Employee({ color, name }: { color: string; name: string }) {
  return (
    <View style={styles.employeeGroup}>
      <View style={[styles.employeeBody, { backgroundColor: color }]}>
        <View style={styles.eyes}><View style={styles.eye} /><View style={styles.eye} /></View>
        <View style={styles.mouth} />
      </View>
      <Text style={styles.employeeName}>{name}</Text>
    </View>
  );
}

function Desk({ vacant = false }: { vacant?: boolean }) {
  return (
    <View style={styles.deskGroup}>
      <View style={styles.deskTop}>
        {vacant ? <Text style={styles.vacantLabel}>空席</Text> : <><View style={styles.monitor}><View style={styles.monitorFoot} /></View><View style={styles.paper} /></>}
      </View>
      <View style={styles.deskFront}><View style={styles.drawer}><View style={styles.drawerHandle} /></View></View>
      <View style={styles.chair}><View style={styles.chairBack} /></View>
    </View>
  );
}

export default function HomeScreen() {
  const { height } = useWindowDimensions();
  const compact = height < 740;
  const [flipped, setFlipped] = useState(false);
  const [tasks, setTasks] = useState(todayTasks.map((title) => ({ title, done: false })));
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [activeTab, setActiveTab] = useState('ホーム');
  const [showSettings, setShowSettings] = useState(false);

  const toggleTask = (index: number) => setTasks((current) =>
    current.map((task, i) => i === index ? { ...task, done: !task.done } : task)
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9E9" />
      <View style={styles.screen}>
        {/* 壁掛けテレビ：オフィスとは別のデジタル画面 */}
        <View style={[styles.tvOuter, compact && styles.tvOuterCompact]}>
          <View style={styles.tvBezel}>
            <View style={styles.tvScreen}>
              <View style={styles.tvHeader}>
                <View style={styles.secretaryAvatar}><Text style={styles.avatarFace}>•ᴗ•</Text></View>
                <View style={styles.greetingBubble}>
                  <Text numberOfLines={1} style={[styles.greeting, compact && styles.greetingCompact]}>おはようございます、社長！</Text>
                </View>
                <Pressable style={styles.settingsButton} onPress={() => setShowSettings(true)}>
                  <Text style={styles.settingsIcon}>⚙</Text>
                </Pressable>
              </View>
              <View style={styles.noticePanel}>
                <Text style={styles.noticeHeading}>お知らせ</Text>
                {notices.map((notice) => (
                  <Pressable key={notice.id} style={styles.noticeButton} onPress={() => setSelectedNotice(notice)}>
                    <View style={styles.noticeEmployeeIcon}>
                      <View style={styles.noticeHead} />
                      <View style={styles.noticeBody} />
                    </View>
                    {notice.count > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{notice.count}</Text></View>}
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
          <View style={styles.tvPower}><View style={styles.tvPowerDot} /></View>
        </View>

        {/* ひとつの部屋として見える、小さな会社のオフィス */}
        <View style={styles.room}>
          <View style={styles.backWall}>
            <View style={styles.wallLeft} />
            <View style={styles.wallRight} />
            <View style={styles.window}><View style={styles.windowCrossV} /><View style={styles.windowCrossH} /></View>
            <View style={styles.plant}><View style={styles.plantLeafLeft} /><View style={styles.plantLeafRight} /><View style={styles.plantPot} /></View>
            <View style={styles.wallShelf}><View style={styles.bookA} /><View style={styles.bookB} /><View style={styles.bookC} /></View>
            <View style={styles.boardFrame}>
              <View style={styles.boardSurface}>
                {!flipped ? (
                  <>
                    <Text style={[styles.boardTitle, compact && styles.boardTitleCompact]}>今日のスケジュール</Text>
                    <View style={styles.scheduleLine}><Text style={styles.time}>10:00</Text><Text style={styles.scheduleText}>企画会議</Text></View>
                    {!compact && <View style={styles.scheduleLine}><Text style={styles.time}>14:00</Text><Text style={styles.scheduleText}>打ち合わせ</Text></View>}
                    <View style={styles.boardRule} />
                    <Text style={[styles.boardTitle, compact && styles.boardTitleCompact]}>今日のタスク</Text>
                    <View style={styles.taskGrid}>
                      {tasks.slice(0, 4).map((task, index) => (
                        <Pressable key={task.title} style={styles.taskCard} onPress={() => toggleTask(index)}>
                          <View style={[styles.pin, { backgroundColor: ['#F3A99B', '#F5C842', '#A9C9D2', '#9EBB83'][index] }]} />
                          <Text numberOfLines={2} style={[styles.taskCardText, task.done && styles.taskDone]}>{task.done ? '✓ ' : ''}{task.title}</Text>
                        </Pressable>
                      ))}
                    </View>
                  </>
                ) : (
                  <>
                    <Text style={[styles.boardTitle, compact && styles.boardTitleCompact]}>その他のタスク</Text>
                    <Text style={styles.boardHint}>日付指定なし・追加した順</Text>
                    {otherTasks.slice(0, compact ? 2 : 3).map((item, index) => <View key={item} style={styles.otherTask}><Text style={styles.otherTaskDot}>●</Text><Text style={styles.scheduleText}>{item}</Text></View>)}
                  </>
                )}
              </View>
              <View style={styles.boardBottom}><View style={styles.boardTray}><Text style={styles.trayPen}>✎</Text><Text style={styles.trayEraser} /></View></View>
              <Pressable style={styles.flipHandleLeft} onPress={() => setFlipped((v) => !v)}><Text style={styles.handleArrow}>↶</Text></Pressable>
              <Pressable style={styles.flipHandleRight} onPress={() => setFlipped((v) => !v)}><Text style={styles.handleArrow}>↷</Text></Pressable>
            </View>
          </View>

          <View style={styles.officeFloor}>
            <View style={styles.floorBoardLine} />
            <View style={styles.occupiedDesks}>
              {staff.map((person) => (
                <View key={person.name} style={styles.workstation}>
                  <Employee color={person.color} name={person.name} />
                  <Desk />
                </View>
              ))}
            </View>
            <View style={styles.vacantDesks}>
              <Desk vacant /><Desk vacant /><Desk vacant />
            </View>
            <View style={styles.floorPlankOne} />
            <View style={styles.floorPlankTwo} />
          </View>
          <View style={styles.roomFrontEdge} />
        </View>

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
      </View>

      <Modal transparent visible={!!selectedNotice} animationType="fade" onRequestClose={() => setSelectedNotice(null)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setSelectedNotice(null)}>
          <View style={styles.modalCard}><Text style={styles.modalTitle}>{selectedNotice?.title}</Text><Text style={styles.modalText}>{selectedNotice?.detail}</Text><Text style={styles.modalClose}>閉じる</Text></View>
        </Pressable>
      </Modal>
      <Modal transparent visible={showSettings} animationType="fade" onRequestClose={() => setShowSettings(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setShowSettings(false)}>
          <View style={styles.modalCard}><Text style={styles.modalTitle}>設定</Text><Text style={styles.modalText}>ホーム画面の試作品です。</Text><Text style={styles.modalClose}>閉じる</Text></View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF9E9' },
  screen: { flex: 1, paddingHorizontal: 9, paddingTop: 3, paddingBottom: 3 },
  tvOuter: { height: 142, marginHorizontal: 5, marginBottom: 7, padding: 5, backgroundColor: '#4B4036', borderRadius: 13, shadowColor: '#493B2D', shadowOpacity: 0.22, shadowRadius: 5, elevation: 5 },
  tvOuterCompact: { height: 122 },
  tvBezel: { flex: 1, padding: 4, borderRadius: 9, backgroundColor: '#2F2B28' },
  tvScreen: { flex: 1, paddingHorizontal: 9, paddingVertical: 7, borderRadius: 5, backgroundColor: '#FFF8E9', borderWidth: 1, borderColor: '#E4D2B2' },
  tvHeader: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  secretaryAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#F3B49E', borderWidth: 2, borderColor: '#D9B88E', alignItems: 'center', justifyContent: 'center' },
  avatarFace: { color: '#704F3A', fontSize: 15, fontWeight: '700' },
  greetingBubble: { flex: 1, backgroundColor: '#FFFEFA', borderWidth: 1, borderColor: '#E5CDA9', borderRadius: 16, paddingVertical: 10, paddingHorizontal: 7 },
  greeting: { color: '#725238', fontSize: 14, fontWeight: '700', textAlign: 'center' },
  greetingCompact: { fontSize: 12 },
  settingsButton: { width: 30, alignItems: 'center', justifyContent: 'center' },
  settingsIcon: { color: '#725238', fontSize: 24 },
  noticePanel: { height: 49, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 7, borderRadius: 14, backgroundColor: '#FFFDF7', borderWidth: 1, borderColor: '#E7D1AC' },
  noticeHeading: { color: '#806246', fontSize: 12, fontWeight: '800', marginRight: 3 },
  noticeButton: { width: 34, height: 34, borderRadius: 17, borderWidth: 1.4, borderColor: '#A88968', backgroundColor: '#FFFAEF', alignItems: 'center', justifyContent: 'center' },
  noticeEmployeeIcon: { width: 21, height: 23, alignItems: 'center', justifyContent: 'flex-end' },
  noticeHead: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#C69A70', borderWidth: 1, borderColor: '#76583D' },
  noticeBody: { width: 19, height: 11, borderTopLeftRadius: 10, borderTopRightRadius: 10, borderWidth: 1.2, borderColor: '#76583D', backgroundColor: '#E8C99C', marginTop: 1 },
  badge: { position: 'absolute', top: -4, right: -3, minWidth: 16, height: 16, borderRadius: 8, backgroundColor: '#EF5948', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  badgeText: { color: '#FFFFFF', fontSize: 9, fontWeight: '800' },
  tvPower: { position: 'absolute', right: 14, bottom: 2, width: 5, height: 5, borderRadius: 3, backgroundColor: '#D8B66D' },
  tvPowerDot: { flex: 1, borderRadius: 3, backgroundColor: '#F5D47E' },

  room: { flex: 1, minHeight: 0, overflow: 'hidden', borderWidth: 2, borderColor: '#C89D64', borderRadius: 7, backgroundColor: '#F5E6CA' },
  backWall: { flex: 1.02, minHeight: 0, backgroundColor: '#F7EBD5', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 25, paddingTop: 6 },
  wallLeft: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 14, backgroundColor: '#EAD6B4', borderRightWidth: 1, borderColor: '#D7BC91' },
  wallRight: { position: 'absolute', right: 0, top: 0, bottom: 0, width: 14, backgroundColor: '#EAD6B4', borderLeftWidth: 1, borderColor: '#D7BC91' },
  window: { position: 'absolute', left: 5, top: '30%', width: 28, height: 70, borderWidth: 3, borderColor: '#C99E69', backgroundColor: '#DCEBF0' },
  windowCrossV: { position: 'absolute', left: '48%', top: 0, bottom: 0, width: 2, backgroundColor: '#C99E69' },
  windowCrossH: { position: 'absolute', left: 0, right: 0, top: '50%', height: 2, backgroundColor: '#C99E69' },
  plant: { position: 'absolute', left: 22, bottom: 4, width: 27, height: 38, alignItems: 'center' },
  plantLeafLeft: { position: 'absolute', top: 0, left: 1, width: 13, height: 22, borderRadius: 12, backgroundColor: '#91A66B', transform: [{ rotate: '-30deg' }] },
  plantLeafRight: { position: 'absolute', top: 0, right: 1, width: 13, height: 22, borderRadius: 12, backgroundColor: '#A8B97B', transform: [{ rotate: '30deg' }] },
  plantPot: { position: 'absolute', bottom: 0, width: 19, height: 15, backgroundColor: '#D8A779', borderBottomLeftRadius: 4, borderBottomRightRadius: 4 },
  wallShelf: { position: 'absolute', right: 7, top: '38%', width: 23, height: 54, backgroundColor: '#D6B17C', borderWidth: 1, borderColor: '#B58B59', flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 5, gap: 2 },
  bookA: { width: 4, height: 25, backgroundColor: '#91A7A2' },
  bookB: { width: 4, height: 31, backgroundColor: '#E6C46C' },
  bookC: { width: 4, height: 21, backgroundColor: '#D89C83' },
  boardFrame: { width: '100%', flex: 1, maxHeight: '96%', backgroundColor: '#C58F50', padding: 5, borderRadius: 5, borderWidth: 2, borderColor: '#A9753E', shadowColor: '#60472C', shadowOpacity: 0.22, shadowRadius: 4, elevation: 3 },
  boardSurface: { flex: 1, backgroundColor: '#FFFCF5', paddingHorizontal: 10, paddingVertical: 6, borderWidth: 1, borderColor: '#E2D3B8' },
  boardTitle: { color: '#705338', fontSize: 14, fontWeight: '800', marginBottom: 3 },
  boardTitleCompact: { fontSize: 12, marginBottom: 1 },
  scheduleLine: { flexDirection: 'row', marginLeft: 8, marginBottom: 2 },
  time: { color: '#8C6846', width: 55, fontSize: 11, fontWeight: '800' },
  scheduleText: { color: '#72563D', fontSize: 11, fontWeight: '600' },
  boardRule: { height: 1, backgroundColor: '#E7D7BC', marginVertical: 4 },
  taskGrid: { flex: 1, flexDirection: 'row', gap: 5, alignItems: 'stretch' },
  taskCard: { flex: 1, minWidth: 0, backgroundColor: '#F7E9CE', borderWidth: 1, borderColor: '#D8BC91', borderRadius: 3, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, paddingTop: 5, marginTop: 2 },
  pin: { position: 'absolute', top: -4, width: 9, height: 9, borderRadius: 5, borderWidth: 1, borderColor: '#9E8565' },
  taskCardText: { color: '#705338', fontSize: 9, textAlign: 'center', fontWeight: '700' },
  taskDone: { textDecorationLine: 'line-through', color: '#A99B88' },
  boardHint: { color: '#A58B6D', fontSize: 10, marginBottom: 5 },
  otherTask: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  otherTaskDot: { color: '#D1A15D', fontSize: 8, marginRight: 8 },
  boardBottom: { height: 12, backgroundColor: '#B9854C', justifyContent: 'center', alignItems: 'flex-end', paddingHorizontal: 7 },
  boardTray: { width: 52, height: 7, backgroundColor: '#E7C38E', borderBottomLeftRadius: 3, borderBottomRightRadius: 3, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  trayPen: { color: '#76583D', fontSize: 8, lineHeight: 9 },
  trayEraser: { width: 10, height: 4, backgroundColor: '#A5B1AE', borderRadius: 1 },
  flipHandleLeft: { position: 'absolute', left: -13, top: '45%', width: 17, height: 31, backgroundColor: '#D6A96D', borderWidth: 1, borderColor: '#A9753E', borderRadius: 4, alignItems: 'center', justifyContent: 'center' },
  flipHandleRight: { position: 'absolute', right: -13, top: '45%', width: 17, height: 31, backgroundColor: '#D6A96D', borderWidth: 1, borderColor: '#A9753E', borderRadius: 4, alignItems: 'center', justifyContent: 'center' },
  handleArrow: { color: '#76583D', fontSize: 13, fontWeight: '800' },

  officeFloor: { flex: 0.98, minHeight: 0, backgroundColor: '#EFD7AE', borderTopWidth: 4, borderTopColor: '#C89D64', paddingTop: 5, paddingHorizontal: 6, justifyContent: 'space-around' },
  floorBoardLine: { position: 'absolute', top: 0, left: 0, right: 0, height: 7, backgroundColor: '#D4B17D' },
  occupiedDesks: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', zIndex: 2 },
  workstation: { width: '23%', alignItems: 'center', justifyContent: 'flex-end' },
  employeeGroup: { alignItems: 'center', justifyContent: 'flex-end', height: 68 },
  employeeBody: { width: 43, height: 49, borderRadius: 23, borderBottomLeftRadius: 13, borderBottomRightRadius: 13, borderWidth: 1.5, borderColor: '#C7A57C', alignItems: 'center', paddingTop: 15, shadowColor: '#72563D', shadowOpacity: 0.12, shadowRadius: 2, elevation: 1 },
  eyes: { flexDirection: 'row', gap: 9 },
  eye: { width: 3, height: 4, borderRadius: 2, backgroundColor: '#5D4835' },
  mouth: { width: 8, height: 4, borderBottomWidth: 1.3, borderColor: '#5D4835', borderRadius: 5, marginTop: 4 },
  employeeName: { color: '#775A3B', fontSize: 8, marginTop: 2 },
  deskGroup: { width: '100%', height: 50, alignItems: 'center' },
  deskTop: { width: '100%', height: 10, backgroundColor: '#D9A96C', borderWidth: 1, borderColor: '#A97743', borderRadius: 2, alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  monitor: { width: 18, height: 12, backgroundColor: '#B5C2C1', borderWidth: 1, borderColor: '#7E8580', borderRadius: 1, position: 'absolute', top: -13 },
  monitorFoot: { width: 5, height: 3, backgroundColor: '#7E8580', alignSelf: 'center', marginTop: 11 },
  paper: { position: 'absolute', right: 8, top: -4, width: 9, height: 7, backgroundColor: '#FFF9E9', borderWidth: 0.5, borderColor: '#C8B28F' },
  deskFront: { width: '94%', height: 26, backgroundColor: '#C99255', borderLeftWidth: 2, borderRightWidth: 2, borderBottomWidth: 2, borderColor: '#A97743' },
  drawer: { position: 'absolute', right: 3, top: 3, width: 13, height: 19, borderWidth: 1, borderColor: '#A97743', justifyContent: 'center', alignItems: 'center' },
  drawerHandle: { width: 5, height: 1.5, backgroundColor: '#8D653E' },
  chair: { position: 'absolute', bottom: -13, width: 21, height: 13, borderRadius: 6, backgroundColor: '#89928F', zIndex: 1 },
  chairBack: { position: 'absolute', top: -8, width: 19, height: 11, borderRadius: 6, backgroundColor: '#9EA7A3', borderWidth: 1, borderColor: '#737C79' },
  vacantDesks: { flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 6, zIndex: 1 },
  vacantLabel: { color: '#775A3B', fontSize: 8, fontWeight: '800' },
  floorPlankOne: { position: 'absolute', top: '48%', left: 0, right: 0, height: 1, backgroundColor: '#E0C79F' },
  floorPlankTwo: { position: 'absolute', top: '76%', left: 0, right: 0, height: 1, backgroundColor: '#E0C79F' },
  roomFrontEdge: { height: 5, backgroundColor: '#C99B60' },

  bottomNav: { height: 58, marginTop: 5, flexDirection: 'row', backgroundColor: '#FFFDF7', borderWidth: 1, borderColor: '#EAD9BD', borderRadius: 17, paddingHorizontal: 4, alignItems: 'center' },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', height: 50, borderRadius: 13 },
  navItemActive: { backgroundColor: '#F9DE7C' },
  navIcon: { color: '#806246', fontSize: 21, height: 25, fontWeight: '700' },
  navIconActive: { color: '#65482F' },
  navLabel: { color: '#806246', fontSize: 9, fontWeight: '600' },
  navLabelActive: { color: '#65482F', fontWeight: '800' },

  modalBackdrop: { flex: 1, backgroundColor: 'rgba(55, 39, 23, 0.35)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  modalCard: { width: '100%', maxWidth: 320, backgroundColor: '#FFF9E9', borderRadius: 20, borderWidth: 2, borderColor: '#E5C58D', padding: 22, alignItems: 'center' },
  modalTitle: { color: '#6D5138', fontSize: 17, fontWeight: '800', marginBottom: 10 },
  modalText: { color: '#806246', fontSize: 14, textAlign: 'center', lineHeight: 22 },
  modalClose: { color: '#A8793E', fontSize: 13, fontWeight: '800', marginTop: 20 },
});
