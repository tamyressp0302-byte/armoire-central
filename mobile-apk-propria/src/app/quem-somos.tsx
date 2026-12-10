import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CatalogoHeader } from '@/components/catalogo-header';

export default function QuemSomos() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <CatalogoHeader destino="/" rotulo="Voltar ao início" />
      <ScrollView contentContainerStyle={styles.conteudo}>
        <View style={styles.hero}>
          <Text style={styles.overline}>ARMOIRE CENTRAL / MANIFESTO</Text>
          <Text accessibilityRole="header" style={styles.heroTitulo}>
            Não apenas moda.{'\n'}<Text style={styles.italico}>Identidade.</Text>
          </Text>
          <Text style={styles.heroTexto}>O que você veste é uma extensão de quem você é.</Text>
          <TouchableOpacity
            accessibilityRole="button"
            style={styles.botaoClaro}
            onPress={() => router.push('/produtos')}
          >
            <Text style={styles.botaoClaroTexto}>EXPLORAR COLEÇÃO</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.secao}>
          <Text style={styles.overlineEscuro}>01 / NOSSA ESSÊNCIA</Text>
          <Text style={styles.titulo}>Criada para quem não segue padrões.</Text>
          <Text style={styles.paragrafo}>
            A Armoire Central nasce da vontade de transformar o vestir em uma experiência de expressão individual. Nossa proposta une moda autoral, personalidade e tecnologia, valorizando a liberdade de construir o próprio estilo.
          </Text>
          <Text style={styles.paragrafo}>
            Mais do que acompanhar tendências, queremos abrir espaço para novas interpretações do cotidiano.
          </Text>
          <Image
            source={require('@/assets/images/armoire/categoria-camisa.png')}
            style={styles.imagem}
            resizeMode="cover"
            accessibilityLabel="Peças da coleção Armoire Central"
          />
          <Text style={styles.legenda}>ARMOIRE / EXPRESSÃO INDIVIDUAL</Text>
        </View>

        <View style={styles.manifesto}>
          <Text style={styles.overline}>02 / NOSSA FILOSOFIA</Text>
          <Text style={styles.manifestoTitulo}>O extraordinário está nos detalhes.</Text>
          <Text style={styles.manifestoTexto}>Cada peça carrega uma intenção. Cada combinação conta uma história. A sua.</Text>
        </View>

        <View style={styles.secao}>
          <Text style={styles.overlineEscuro}>03 / UMA NOVA EXPERIÊNCIA</Text>
          <Text style={styles.titulo}>MY ARMOIRE.</Text>
          <Text style={styles.paragrafo}>
            Seu estilo, suas escolhas. Explore combinações de peças, salve seus looks favoritos e descubra novas possibilidades antes de comprar.
          </Text>
          <Text style={styles.overlineEscuro}>04 / PENSADA PARA VOCÊ</Text>
          <Text style={styles.subtitulo}>Mais liberdade. Menos imprevistos.</Text>
          <Text style={styles.paragrafo}>
            A proposta de duplo endereço permite cadastrar um endereço principal e outro alternativo, com mais flexibilidade para receber suas compras.
          </Text>
        </View>

        <View style={styles.final}>
          <Text style={styles.overline}>ARMOIRE CENTRAL</Text>
          <Text style={styles.finalTitulo}>Vista sua essência.</Text>
          <TouchableOpacity
            accessibilityRole="button"
            style={styles.botaoClaro}
            onPress={() => router.push('/produtos')}
          >
            <Text style={styles.botaoClaroTexto}>EXPLORAR COLEÇÃO</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  conteudo: { width: '100%', maxWidth: 900, alignSelf: 'center', backgroundColor: '#FFF' },
  hero: { backgroundColor: '#111', minHeight: 320, justifyContent: 'center', padding: 28 },
  overline: { color: '#B7B7B7', fontSize: 10, letterSpacing: 2.2, marginBottom: 14 },
  heroTitulo: { color: '#FFF', fontSize: 34, lineHeight: 41, fontWeight: '500' },
  italico: { fontStyle: 'italic' },
  heroTexto: { color: '#DDD', fontSize: 14, lineHeight: 22, marginTop: 14, marginBottom: 22 },
  botaoClaro: { alignSelf: 'flex-start', borderWidth: 1, borderColor: '#FFF', paddingHorizontal: 18, paddingVertical: 12, minHeight: 44, justifyContent: 'center' },
  botaoClaroTexto: { color: '#FFF', fontSize: 10, fontWeight: '600', letterSpacing: 1.2 },
  secao: { padding: 24 },
  overlineEscuro: { color: '#777', fontSize: 10, letterSpacing: 2, marginBottom: 12, marginTop: 10 },
  titulo: { color: '#111', fontSize: 26, lineHeight: 33, fontWeight: '500', marginBottom: 14 },
  paragrafo: { color: '#555', fontSize: 14, lineHeight: 23, marginBottom: 14 },
  imagem: { width: '100%', height: 250, marginTop: 8, backgroundColor: '#F4F4F2' },
  legenda: { color: '#777', fontSize: 9, letterSpacing: 1.5, marginTop: 10 },
  manifesto: { backgroundColor: '#F4F4F2', padding: 28, minHeight: 210, justifyContent: 'center' },
  manifestoTitulo: { color: '#111', fontSize: 27, lineHeight: 34, fontWeight: '500' },
  manifestoTexto: { color: '#555', fontSize: 14, lineHeight: 22, marginTop: 14 },
  subtitulo: { color: '#111', fontSize: 19, lineHeight: 27, fontWeight: '500', marginBottom: 10 },
  final: { backgroundColor: '#111', alignItems: 'center', padding: 30 },
  finalTitulo: { color: '#FFF', fontSize: 28, marginBottom: 20 },
});
