import { FontAwesome } from '@expo/vector-icons';
import { useState } from 'react';
import { Linking, Modal, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function AcessibilidadeFlutuante() {
  const [aberto, setAberto] = useState(false);

  async function abrirConfiguracoes() {
    try {
      if (Platform.OS === 'android') await Linking.sendIntent('android.settings.ACCESSIBILITY_SETTINGS');
      else await Linking.openSettings();
    } catch {
      await Linking.openSettings();
    }
  }

  return (
    <>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel="Abrir opções de acessibilidade" accessibilityHint="Abre as opções do leitor de tela e acessibilidade" style={styles.fab} onPress={() => setAberto(true)}>
        <FontAwesome name="universal-access" size={26} color="#FFF" />
      </TouchableOpacity>
      <Modal visible={aberto} transparent animationType="fade" onRequestClose={() => setAberto(false)}>
        <View style={styles.fundo}>
          <View accessibilityViewIsModal style={styles.painel}>
            <View style={styles.cabecalho}>
              <Text accessibilityRole="header" style={styles.titulo}>Acessibilidade</Text>
              <TouchableOpacity accessibilityRole="button" accessibilityLabel="Fechar opções de acessibilidade" onPress={() => setAberto(false)} style={styles.fechar}>
                <FontAwesome name="times" size={20} color="#111" />
              </TouchableOpacity>
            </View>
            <Text style={styles.texto}>Ative o TalkBack para ouvir os nomes e as instruções dos botões, campos e imagens do aplicativo.</Text>
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="Abrir configurações de acessibilidade do Android para ativar o TalkBack" style={styles.botao} onPress={() => { setAberto(false); void abrirConfiguracoes(); }}>
              <FontAwesome name="universal-access" size={19} color="#FFF" />
              <Text style={styles.botaoTexto}>ABRIR CONFIGURAÇÕES DE ACESSIBILIDADE</Text>
            </TouchableOpacity>
            <Text style={styles.nota}>Na tela do Android, escolha TalkBack e ative o serviço. O sistema pede sua confirmação antes de ligá-lo.</Text>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  fab: { position: 'absolute', zIndex: 100, right: 18, bottom: 90, width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', backgroundColor: '#111', borderColor: '#FFF', borderWidth: 2, elevation: 8 },
  fundo: { flex: 1, justifyContent: 'center', padding: 22, backgroundColor: 'rgba(0,0,0,0.58)' }, painel: { width: '100%', maxWidth: 520, alignSelf: 'center', backgroundColor: '#FFF', padding: 22, borderRadius: 12, elevation: 12 },
  cabecalho: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 }, titulo: { color: '#111', fontSize: 23, fontWeight: '600' }, fechar: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  texto: { color: '#333', fontSize: 15, lineHeight: 23, marginTop: 14 }, botao: { minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingHorizontal: 14, backgroundColor: '#111', marginTop: 22 }, botaoTexto: { flexShrink: 1, color: '#FFF', fontWeight: '600', fontSize: 12, textAlign: 'center', letterSpacing: 0.4 }, nota: { color: '#555', fontSize: 12, lineHeight: 19, marginTop: 16 },
});
