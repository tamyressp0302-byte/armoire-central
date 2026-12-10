import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CatalogoHeader } from '@/components/catalogo-header';
import { atualizarConta, cadastrar, entrar, mensagemAuth, restaurarSessao, sair, type AuthSession } from '@/lib/auth';

export default function Conta() {
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [sessao, setSessao] = useState<AuthSession | null>(null);
  const [editando, setEditando] = useState(false);
  const [novaSenha, setNovaSenha] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    restaurarSessao().then((atual) => {
      setSessao(atual);
      setNome(atual?.user.user_metadata?.full_name || atual?.user.user_metadata?.nome || '');
      setEmail(atual?.user.email || '');
    }).catch(() => setSessao(null));
  }, []);

  async function executar(acao: () => Promise<AuthSession | null>, sucesso: string) {
    setCarregando(true); setMensagem('');
    try {
      const resultado = await acao();
      if (resultado) {
        setSessao(resultado);
        setNome(resultado.user.user_metadata?.full_name || resultado.user.user_metadata?.nome || '');
        setEmail(resultado.user.email || '');
      }
      setMensagem(sucesso);
    } catch (error) { setMensagem(mensagemAuth(error)); }
    finally { setCarregando(false); }
  }

  return (
    <SafeAreaView style={styles.container}>
      <CatalogoHeader destino="/" rotulo="Voltar ao início" />
      <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
        <Text style={styles.overline}>ARMOIRE CENTRAL</Text>
        <Text accessibilityRole="header" style={styles.titulo}>{sessao ? 'Sua conta' : modoCadastro ? 'Criar conta' : 'Área do cliente'}</Text>
        {sessao ? (
          <View>
            {editando ? (
              <>
                <Text style={styles.texto}>Atualize seus dados. Deixe a nova senha em branco para mantê-la.</Text>
                <TextInput accessibilityLabel="Nome completo da conta" autoComplete="name" placeholder="Nome completo" value={nome} onChangeText={setNome} style={styles.campo} />
                <TextInput accessibilityLabel="E-mail da conta" autoComplete="email" keyboardType="email-address" autoCapitalize="none" placeholder="E-mail" value={email} onChangeText={setEmail} style={styles.campo} />
                <TextInput accessibilityLabel="Nova senha opcional" autoComplete="new-password" secureTextEntry placeholder="Nova senha (opcional)" value={novaSenha} onChangeText={setNovaSenha} style={styles.campo} />
                <TouchableOpacity accessibilityRole="button" accessibilityLabel="Salvar alterações da conta" accessibilityState={{ disabled: carregando }} style={[styles.botao, carregando && styles.desabilitado]} disabled={carregando} onPress={() => {
                  if (!nome.trim() || !email.trim()) { setMensagem('Preencha seu nome e e-mail.'); return; }
                  if (novaSenha && novaSenha.length < 6) { setMensagem('Use uma senha de pelo menos 6 caracteres.'); return; }
                  void (async () => {
                    setCarregando(true); setMensagem('');
                    try {
                      const atualizada = await atualizarConta(sessao, { nome, email, novaSenha: novaSenha || undefined });
                      setSessao(atualizada); setNome(atualizada.user.user_metadata?.full_name || nome.trim()); setEmail(atualizada.user.email || email.trim()); setNovaSenha(''); setEditando(false);
                      setMensagem('Dados atualizados. Se você mudou o e-mail, confirme a alteração na mensagem enviada para o novo endereço.');
                    } catch (error) { setMensagem(mensagemAuth(error)); }
                    finally { setCarregando(false); }
                  })();
                }}>
                  {carregando ? <ActivityIndicator color="#FFF" /> : <Text style={styles.botaoTexto}>SALVAR ALTERAÇÕES</Text>}
                </TouchableOpacity>
                <TouchableOpacity accessibilityRole="button" accessibilityLabel="Cancelar edição dos dados" style={styles.alternar} onPress={() => { setEditando(false); setNovaSenha(''); setNome(sessao.user.user_metadata?.full_name || sessao.user.user_metadata?.nome || ''); setEmail(sessao.user.email || ''); setMensagem(''); }}>
                  <Text style={styles.alternarTexto}>Cancelar</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={styles.rotuloPerfil}>NOME</Text>
                <Text style={styles.valorPerfil}>{sessao.user.user_metadata?.full_name || sessao.user.user_metadata?.nome || 'Cliente Armoire'}</Text>
                <Text style={styles.rotuloPerfil}>E-MAIL</Text>
                <Text style={styles.valorPerfil}>{sessao.user.email || 'E-mail não disponível'}</Text>
                <TouchableOpacity accessibilityRole="button" accessibilityLabel="Editar nome, e-mail ou senha da conta" style={styles.botao} onPress={() => { setEditando(true); setMensagem(''); }}>
                  <Text style={styles.botaoTexto}>EDITAR MEUS DADOS</Text>
                </TouchableOpacity>
              </>
            )}
            {!!mensagem && <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.feedback}>{mensagem}</Text>}
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="Sair da conta" style={styles.sair} onPress={() => executar(async () => { await sair(); setSessao(null); setEditando(false); return null; }, 'Você saiu da conta.') }>
              <Text style={styles.botaoTexto}>SAIR</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.texto}>{modoCadastro ? 'Cadastre-se com seu e-mail e crie uma senha.' : 'Entre com o e-mail e a senha da sua conta.'}</Text>
            {modoCadastro && <TextInput accessibilityLabel="Nome completo" autoComplete="name" placeholder="Nome completo" value={nome} onChangeText={setNome} style={styles.campo} />}
            <TextInput accessibilityLabel="E-mail" autoComplete="email" keyboardType="email-address" autoCapitalize="none" placeholder="E-mail" value={email} onChangeText={setEmail} style={styles.campo} />
            <TextInput accessibilityLabel="Senha" autoComplete={modoCadastro ? 'new-password' : 'password'} secureTextEntry placeholder="Senha (mínimo 6 caracteres)" value={senha} onChangeText={setSenha} style={styles.campo} />
            <TouchableOpacity accessibilityRole="button" accessibilityLabel={modoCadastro ? 'Criar conta com e-mail e senha' : 'Entrar com e-mail e senha'} accessibilityState={{ disabled: carregando }} style={[styles.botao, carregando && styles.desabilitado]} disabled={carregando} onPress={() => {
              if (!email.trim() || !senha || (modoCadastro && !nome.trim())) { setMensagem('Preencha os campos obrigatórios.'); return; }
              if (modoCadastro && senha.length < 6) { setMensagem('Use uma senha de pelo menos 6 caracteres.'); return; }
              void executar(() => modoCadastro ? cadastrar(nome, email, senha).then((s) => s.access_token ? s : null) : entrar(email, senha), modoCadastro ? 'Cadastro enviado. Se o app pedir confirmação, confira seu e-mail.' : 'Entrada realizada.');
            }}>
              {carregando ? <ActivityIndicator color="#FFF" /> : <Text style={styles.botaoTexto}>{modoCadastro ? 'CRIAR CONTA' : 'ENTRAR'}</Text>}
            </TouchableOpacity>
            <TouchableOpacity accessibilityRole="button" accessibilityLabel={modoCadastro ? 'Já tenho uma conta' : 'Criar uma conta'} style={styles.alternar} onPress={() => { setModoCadastro(!modoCadastro); setMensagem(''); }}>
              <Text style={styles.alternarTexto}>{modoCadastro ? 'Já tem uma conta? Entrar' : 'Não tem conta? Cadastre-se'}</Text>
            </TouchableOpacity>
            {!!mensagem && <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.feedback}>{mensagem}</Text>}
          </>
        )}
        <Text style={styles.nota}>Use uma senha que você não compartilha com outras pessoas. Sua senha não fica salva no aplicativo.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' }, conteudo: { flexGrow: 1, justifyContent: 'center', padding: 28, width: '100%', maxWidth: 760, alignSelf: 'center' },
  overline: { color: '#777', fontSize: 10, letterSpacing: 2.5, marginBottom: 12 }, titulo: { color: '#111', fontSize: 30, fontWeight: '500' },
  texto: { color: '#555', fontSize: 14, lineHeight: 23, marginTop: 16, marginBottom: 24 }, campo: { borderWidth: 1, borderColor: '#CCC', minHeight: 50, paddingHorizontal: 14, marginBottom: 12, color: '#111', fontSize: 15 },
  botao: { backgroundColor: '#111', minHeight: 48, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20, marginTop: 8 }, botaoTexto: { color: '#FFF', fontSize: 12, fontWeight: '600', letterSpacing: 1.2 },
  alternar: { minHeight: 48, justifyContent: 'center', alignItems: 'center' }, alternarTexto: { color: '#333', textDecorationLine: 'underline' },
  feedback: { color: '#333', fontSize: 14, lineHeight: 21, padding: 12, backgroundColor: '#F2F2F2', marginTop: 12 }, nota: { color: '#666', fontSize: 12, lineHeight: 19, marginTop: 22 }, desabilitado: { opacity: 0.65 },
  rotuloPerfil: { color: '#777', fontSize: 10, letterSpacing: 1.3, marginTop: 18 }, valorPerfil: { color: '#111', fontSize: 16, marginTop: 5 }, sair: { alignSelf: 'flex-start', backgroundColor: '#555', minHeight: 46, justifyContent: 'center', paddingHorizontal: 20, marginTop: 14 },
});
