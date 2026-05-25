import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Home, User } from 'lucide-react-native';
import colors from './assets/theme/color';

const tipsData = [
  {
    id: 1,
    headline: 'Tips Kesehatan Mental',
    content: 'Luangkan waktu 10 menit setiap pagi untuk meditasi dan relaksasi pikiran.',
  },
  {
    id: 2,
    headline: 'Tips Produktivitas Kerja',
    content: 'Gunakan teknik Pomodoro: kerja 25 menit, istirahat 5 menit untuk hasil maksimal.',
  },
  {
    id: 3,
    headline: 'Tips Tidur Berkualitas',
    content: 'Hindari penggunaan gadget 1 jam sebelum tidur untuk tidur yang lebih nyenyak.',
  },
  {
    id: 4,
    headline: 'Tips Olahraga Teratur',
    content: 'Mulai dengan olahraga ringan 30 menit setiap hari untuk menjaga kesehatan tubuh.',
  },
];

export default function App() {
  return (
    <View style={styles.container}>
      {/* Navbar */}
      <View style={styles.navbar}>
        <Text style={styles.appTitle}>LOCAD</Text>
        <View style={styles.menuContainer}>
          <TouchableOpacity>
            <Text style={styles.menuItem}>TIPS</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.menuItem}>BERITA</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.menuItem}>JADWAL</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        {tipsData.map((tip, index) => (
          <View key={tip.id}>
            <View style={styles.tipCard}>
              <Text style={styles.headline}>{tip.headline}</Text>
              <Text style={styles.tipContent}>{tip.content}</Text>
            </View>
            {index < tipsData.length - 1 && <View style={styles.separator} />}
          </View>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerItem}>
          <Home size={24} color={colors.grey()} />
          <Text style={styles.footerText}>HOME</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerItem}>
          <User size={24} color={colors.grey()} />
          <Text style={styles.footerText}>AKUN</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
  },
  navbar: {
    backgroundColor: colors.grey(0.3),
    paddingTop: 40,
    paddingBottom: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.black(),
    marginBottom: 10,
  },
  menuContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 30,
  },
  menuItem: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black(),
  },
  content: {
    flex: 1,
    padding: 15,
    backgroundColor: colors.white(),
  },
  tipCard: {
    backgroundColor: colors.white(),
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  headline: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.blue(),
    marginBottom: 8,
  },
  tipContent: {
    fontSize: 13,
    color: colors.black(),
    lineHeight: 20,
  },
  separator: {
    height: 1,
    backgroundColor: colors.grey(0.3),
    marginVertical: 10,
  },
  footer: {
    flexDirection: 'row',
    backgroundColor: colors.grey(0.3),
    paddingVertical: 12,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: colors.grey(0.2),
  },
  footerItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  footerText: {
    fontSize: 12,
    color: colors.black(),
    fontWeight: '500',
  },
});
