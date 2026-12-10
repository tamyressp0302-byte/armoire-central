import { FontAwesome } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CatalogoHeader } from '@/components/catalogo-header';

const SUPABASE_URL = 'https://wcuutgmwlipshdpqxbim.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_sbX0g8RVoczkFCE4rRtrzQ_n7xvWHL1';
const assuntos = [
  'Produtos e tamanhos',
  'Pedidos e entregas',
  'Minha conta',
  'MY ARMOIRE',
  'Problemas técnicos',
  'Sugestões',
  'Outros',
];

export default function FaleConosco() {
  const params = useLocalSearchParams<{ assunto?: string | string[] }>();
  const assuntoInicial = typeof params.assunto === 'string' && assuntos.includes(params.assunto)
    ? params.assunto
    : '';
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [assunto, setAssunto] = useState(assuntoInicial);
  const [mensagem, setMensagem] = useState('');
  const [consentimento, setConsentimento] = useState(false);
  const [assuntoVisivel, setAssuntoVisivel] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [feedback, setFeedback] = useState<{ erro: boolean; texto: string } | null>(null);

  async function enviarMensagem() {
    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim();
    const mensagemLimpa = mensagem.trim();

    if (nomeLimpo.length < 2 || nomeLimpo.length > 120) {
      setFeedback({ erro: true, texto: 'Informe um nome válido.' });
      return;
    }
    if (emailLimpo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)) {
      setFeedback({ erro: true, texto: 'Informe um endereço de e-mail válido.' });
      return;
    }
    if (!assuntos.includes(assunto)) {
      setFeedback({ erro: true, texto: 'Selecione o assunto da sua mensagem.' });
      return;
    }
    if (mensagemLimpa.length < 10 || mensagemLimpa.length > 1500) {
      setFeedback({ erro: true, texto: 'Escreva uma mensagem entre 10 e 1500 caracteres.' });
      return;
    }
    if (!consentimento) {
      setFeedback({ erro: true, texto: 'Autorize a utilização dos dados para o atendimento.' });
      return;
    }

    setEnviando(true);
    setFeedback(null);
    try {
      const resposta = await fetch(`${SUPABASE_URL}/rest/v1/mensagens_contato`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          nome: nomeLimpo,
          email: emailLimpo,
          assunto,
          mensagem: mensagemLimpa,
          consentimento: true,
        }),
      });

      if (!resposta.ok) throw new Error('Não foi possível enviar sua mensagem. Verifique a conexão e tente novamente.');

      setNome('');
      setEmail('');
      setAssunto('');
      setMensagem('');
      setConsentimento(false);
      setFeedback({ erro: false, texto: 'Sua mensagem foi registrada. Agradecemos por entrar em contato com a Armoire Central.' });
    } catch {
      setFeedback({ erro: true, texto: 'Não foi possível enviar sua mensagem. Verifique a conexão e tente novamente.' });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <CatalogoHeader destino="/" rotulo="Voltar ao início" />
      <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <Text style={styles.overlineClaro}>ARMOIRE CENTRAL / CLIENT SERVICES</Text>
          <Text accessibilityRole="header" style={styles.heroTitulo}>Estamos aqui{'\n'}para você.</Text>
          <Text style={styles.heroTexto}>Uma experiência de atendimento à altura do seu estilo.</Text>
        </View>

        <View style={styles.informacoes}>
          <Text style={styles.overline}>01 / CENTRAL DE ATENDIMENTO</Text>
          <Text style={styles.titulo}>Vamos conversar.</Text>
          <Text style={styles.paragrafo}>
            Cada detalhe da sua experiência importa. Envie uma dúvida, sugestão ou solicitação de suporte pelo formulário.
          </Text>
          <View style={styles.servico}>
            <FontAwesome name="envelope-o" size={18} color="#111" />
            <View style={styles.servicoTexto}>
              <Text style={styles.servicoTitulo}>Atendimento ao cliente</Text>
              <Text style={styles.paragrafoPequeno}>Envie sua mensagem através do formulário.</Text>
            </View>
          </View>
          <View style={styles.servico}>
            <FontAwesome name="cube" size={18} color="#111" />
            <View style={styles.servicoTexto}>
              <Text style={styles.servicoTitulo}>Suporte aos pedidos</Text>
              <Text style={styles.paragrafoPequeno}>Dúvidas sobre compras, entregas e pedidos.</Text>
            </View>
          </View>
          <View style={styles.servico}>
            <FontAwesome name="user-o" size={18} color="#111" />
            <View style={styles.servicoTexto}>
              <Text style={styles.servicoTitulo}>Produtos e conta</Text>
              <Text style={styles.paragrafoPequeno}>Informações sobre peças, tamanhos e acesso à conta.</Text>
            </View>
          </View>
        </View>

        <View style={styles.formulario}>
          <Text style={styles.overline}>ENVIE SUA MENSAGEM</Text>
          <Text style={styles.formTitulo}>Como podemos ajudar?</Text>
          <Text style={styles.paragrafo}>Os campos com * são obrigatórios.</Text>

          <Text style={styles.rotulo}>NOME COMPLETO *</Text>
          <TextInput
            accessibilityLabel="Nome completo"
            style={styles.campo}
            value={nome}
            onChangeText={setNome}
            placeholder="Seu nome completo"
            placeholderTextColor="#888"
            autoComplete="name"
            maxLength={120}
          />

          <Text style={styles.rotulo}>E-MAIL *</Text>
          <TextInput
            accessibilityLabel="E-mail"
            style={styles.campo}
            value={email}
            onChangeText={setEmail}
            placeholder="Seu endereço de e-mail"
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            maxLength={254}
          />

          <Text style={styles.rotulo}>ASSUNTO *</Text>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={assunto || 'Selecionar assunto'}
            style={styles.seletor}
            onPress={() => setAssuntoVisivel(true)}
          >
            <Text style={assunto ? styles.seletorTexto : styles.placeholder}>
              {assunto || 'Selecione um assunto'}
            </Text>
            <FontAwesome name="chevron-down" size={12} color="#555" />
          </TouchableOpacity>

          <Text style={styles.rotulo}>MENSAGEM *</Text>
          <TextInput
            accessibilityLabel="Mensagem"
            style={[styles.campo, styles.campoMensagem]}
            value={mensagem}
            onChangeText={setMensagem}
            placeholder="Conte-nos como podemos ajudar..."
            placeholderTextColor="#888"
            multiline
            textAlignVertical="top"
            maxLength={1500}
          />
          <Text style={styles.contagem}>{mensagem.length} / 1500</Text>

          <TouchableOpacity
            accessibilityRole="checkbox"
            accessibilityState={{ checked: consentimento }}
            style={styles.consentimento}
            onPress={() => setConsentimento(!consentimento)}
          >
            <View style={[styles.caixa, consentimento && styles.caixaMarcada]}>
              {consentimento && <FontAwesome name="check" size={12} color="#FFF" />}
            </View>
            <Text style={styles.consentimentoTexto}>
              Autorizo a utilização dos dados informados para o atendimento desta solicitação.
            </Text>
          </TouchableOpacity>

          {feedback && (
            <Text accessibilityRole="alert" style={[styles.feedback, feedback.erro ? styles.feedbackErro : styles.feedbackSucesso]}>
              {feedback.texto}
            </Text>
          )}

          <TouchableOpacity
            accessibilityRole="button"
            accessibilityState={{ disabled: enviando }}
            style={[styles.enviar, enviando && styles.enviarDesabilitado]}
            onPress={enviarMensagem}
            disabled={enviando}
          >
            {enviando ? <ActivityIndicator color="#FFF" /> : <Text style={styles.enviarTexto}>ENVIAR MENSAGEM</Text>}
          </TouchableOpacity>
          <Text style={styles.notaPrivacidade}>
            A mensagem e os dados preenchidos serão enviados para a central de atendimento após tocar em “Enviar mensagem”.
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={assuntoVisivel}
        transparent
        animationType="slide"
        onRequestClose={() => setAssuntoVisivel(false)}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalConteudo}>
            <View style={styles.modalCabecalho}>
              <Text style={styles.formTitulo}>Selecione um assunto</Text>
              <TouchableOpacity accessibilityRole="button" accessibilityLabel="Fechar" onPress={() => setAssuntoVisivel(false)}>
                <FontAwesome name="close" size={22} color="#111" />
              </TouchableOpacity>
            </View>
            {assuntos.map((opcao) => (
              <TouchableOpacity
                key={opcao}
                accessibilityRole="button"
                style={styles.opcaoAssunto}
                onPress={() => { setAssunto(opcao); setAssuntoVisivel(false); }}
              >
                <Text style={styles.seletorTexto}>{opcao}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  conteudo: { width: '100%', maxWidth: 900, alignSelf: 'center', paddingBottom: 32 },
  hero: { minHeight: 260, backgroundColor: '#111', justifyContent: 'center', padding: 28 },
  overlineClaro: { color: '#B7B7B7', fontSize: 10, letterSpacing: 2, marginBottom: 14 },
  heroTitulo: { color: '#FFF', fontSize: 34, lineHeight: 41, fontWeight: '500' },
  heroTexto: { color: '#DDD', fontSize: 14, lineHeight: 22, marginTop: 14 },
  informacoes: { paddingHorizontal: 24, paddingTop: 28, paddingBottom: 18 },
  overline: { color: '#777', fontSize: 10, letterSpacing: 2, marginBottom: 10 },
  titulo: { color: '#111', fontSize: 28, fontWeight: '500', marginBottom: 12 },
  paragrafo: { color: '#666', fontSize: 13, lineHeight: 21, marginBottom: 12 },
  servico: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  servicoTexto: { flex: 1 },
  servicoTitulo: { color: '#111', fontSize: 13, fontWeight: '600', marginBottom: 4 },
  paragrafoPequeno: { color: '#666', fontSize: 12, lineHeight: 18 },
  formulario: { backgroundColor: '#F7F7F5', padding: 24, marginTop: 10 },
  formTitulo: { color: '#111', fontSize: 21, fontWeight: '500' },
  rotulo: { color: '#222', fontSize: 10, fontWeight: '600', letterSpacing: 1, marginTop: 18, marginBottom: 8 },
  campo: { minHeight: 48, borderWidth: 1, borderColor: '#D5D5D5', backgroundColor: '#FFF', paddingHorizontal: 13, color: '#111', fontSize: 14 },
  campoMensagem: { minHeight: 140, paddingTop: 12 },
  seletor: { minHeight: 48, borderWidth: 1, borderColor: '#D5D5D5', backgroundColor: '#FFF', paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  seletorTexto: { color: '#222', fontSize: 13 },
  placeholder: { color: '#888', fontSize: 13 },
  contagem: { color: '#777', fontSize: 10, textAlign: 'right', marginTop: 6 },
  consentimento: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginTop: 20 },
  caixa: { width: 20, height: 20, borderWidth: 1, borderColor: '#777', backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  caixaMarcada: { backgroundColor: '#111', borderColor: '#111' },
  consentimentoTexto: { flex: 1, color: '#555', fontSize: 12, lineHeight: 18 },
  feedback: { fontSize: 12, lineHeight: 18, marginTop: 16 },
  feedbackErro: { color: '#A11' },
  feedbackSucesso: { color: '#27613C' },
  enviar: { minHeight: 48, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  enviarDesabilitado: { opacity: 0.65 },
  enviarTexto: { color: '#FFF', fontSize: 11, fontWeight: '600', letterSpacing: 1.2 },
  notaPrivacidade: { color: '#777', fontSize: 10, lineHeight: 16, marginTop: 12 },
  modalFundo: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalConteudo: { backgroundColor: '#FFF', paddingHorizontal: 22, paddingTop: 22, paddingBottom: 30, borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  modalCabecalho: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  opcaoAssunto: { minHeight: 48, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#EEE' },
});
