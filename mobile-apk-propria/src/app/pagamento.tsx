import QRCode from 'qrcode';
import { useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CatalogoHeader } from '@/components/catalogo-header';
import { formatarPreco, produtos } from '@/data/produtos';

const DICIONARIO_URL = 'https://www.dicio.com.br/saudade/';

export default function Pagamento() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const produto = typeof id === 'string' ? produtos.find((item) => item.id === id) : undefined;
  const qr = useMemo(() => {
    const code = QRCode.create(DICIONARIO_URL, { errorCorrectionLevel: 'M' });
    const n = code.modules.size;
    let path = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (code.modules.data[y * n + x]) path += `M${x},${y}h1v1h-1z`;
    return { size: n, path };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <CatalogoHeader destino="/produtos" rotulo="Voltar ao catálogo" />
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.overline}>ARMOIRE CENTRAL</Text>
        <Text accessibilityRole="header" style={styles.titulo}>Pagamento demonstrativo</Text>
        {produto ? <Text style={styles.produto}>{produto.nome} · {formatarPreco(produto.preco)}</Text> : null}
        <View accessibilityRole="alert" style={styles.aviso}>
          <Text style={styles.avisoTexto}>Demonstração acadêmica: não é uma cobrança Pix, não transfere dinheiro e não confirma pedido.</Text>
        </View>
        <Text accessibilityRole="header" style={styles.subtitulo}>PIX — QR do dicionário</Text>
        <Text style={styles.texto}>Leia este QR code com a câmera para abrir a definição da palavra “saudade”. Ele não contém chave Pix nem dados bancários.</Text>
        <View accessible accessibilityRole="image" accessibilityLabel="QR code que abre a definição da palavra saudade no Dicio; não é um código de pagamento Pix." style={styles.qrBox}>
          <Svg width={260} height={260} viewBox={`-2 -2 ${qr.size + 4} ${qr.size + 4}`}>
            <Path d={`M-2,-2h${qr.size + 4}v${qr.size + 4}h-${qr.size + 4}z`} fill="#FFFFFF" />
            <Path d={qr.path} fill="#111111" />
          </Svg>
        </View>
        <TouchableOpacity accessibilityRole="link" accessibilityLabel="Abrir definição de saudade no Dicio" style={styles.botao} onPress={() => void Linking.openURL(DICIONARIO_URL)}>
          <Text style={styles.botaoTexto}>ABRIR DEFINIÇÃO DE “SAUDADE”</Text>
        </TouchableOpacity>
        <Text style={styles.nota}>Para aceitar pagamentos reais, será necessário integrar um provedor de pagamentos e um backend configurado pela responsável pelo projeto.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' }, conteudo: { alignItems: 'flex-start', padding: 24, width: '100%', maxWidth: 760, alignSelf: 'center' },
  overline: { color: '#777', fontSize: 10, letterSpacing: 2.5, marginBottom: 12 }, titulo: { color: '#111', fontSize: 28, fontWeight: '500' }, produto: { color: '#444', fontSize: 15, marginTop: 12 },
  aviso: { borderLeftWidth: 4, borderLeftColor: '#A85D12', backgroundColor: '#FFF4E5', padding: 14, marginTop: 18, width: '100%' }, avisoTexto: { color: '#492E16', fontSize: 14, lineHeight: 21 },
  subtitulo: { color: '#111', fontSize: 18, fontWeight: '600', marginTop: 24 }, texto: { color: '#555', fontSize: 14, lineHeight: 22, marginTop: 8 }, qrBox: { alignSelf: 'center', padding: 12, backgroundColor: '#FFF', marginTop: 20, borderWidth: 1, borderColor: '#DDD' },
  botao: { minHeight: 48, alignItems: 'center', justifyContent: 'center', alignSelf: 'stretch', backgroundColor: '#111', padding: 12, marginTop: 16 }, botaoTexto: { color: '#FFF', fontSize: 11, fontWeight: '600', textAlign: 'center', letterSpacing: 0.8 }, nota: { color: '#666', fontSize: 12, lineHeight: 19, marginTop: 20 },
});
