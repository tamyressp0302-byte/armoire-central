import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CatalogoHeader } from '@/components/catalogo-header';
import { categoriasProduto, formatarPreco, produtos, type GrupoCategoria } from '@/data/produtos';

export default function Produtos() {
  const router = useRouter();
  const params = useLocalSearchParams<{ categoria?: string | string[] }>();
  const [busca, setBusca] = useState('');
  const categoriaParametro = typeof params.categoria === 'string' ? params.categoria : 'todas';
  const categoriaInicial: GrupoCategoria | 'todas' =
    categoriaParametro === 'todas' || categoriasProduto.some((item) => item.id === categoriaParametro)
      ? categoriaParametro as GrupoCategoria | 'todas'
      : 'todas';
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<GrupoCategoria | 'todas'>(categoriaInicial);
  const { width } = useWindowDimensions();
  const tituloCategoria = categoriaSelecionada === 'todas'
    ? 'NOSSA COLEÇÃO'
    : categoriasProduto.find((item) => item.id === categoriaSelecionada)?.nome.toLocaleUpperCase('pt-BR') ?? 'NOSSA COLEÇÃO';
  useEffect(() => {
    setCategoriaSelecionada(categoriaInicial);
  }, [categoriaInicial]);

  const produtosFiltrados = produtos.filter((produto) => {
    const correspondeCategoria = categoriaSelecionada === 'todas' || produto.grupo === categoriaSelecionada;
    const textoBusca = `${produto.nome} ${produto.categoria} ${produto.descricao}`.toLocaleLowerCase('pt-BR');
    return correspondeCategoria && textoBusca.includes(busca.trim().toLocaleLowerCase('pt-BR'));
  });
  const colunas = width < 360 ? 1 : width < 768 ? 2 : 3;
  const larguraCard = (Math.min(width, 1100) - 40 - (colunas - 1) * 16) / colunas;

  return (
    <SafeAreaView style={styles.container}>
      <CatalogoHeader destino="/" rotulo="Voltar ao início" />
      <FlatList
        key={colunas}
        data={produtosFiltrados}
        keyExtractor={(item) => item.id}
        numColumns={colunas}
        style={styles.lista}
        contentContainerStyle={styles.conteudo}
        columnWrapperStyle={colunas > 1 ? styles.linha : undefined}
        ListHeaderComponent={
          <View style={styles.introducao}>
            <Text style={styles.overline}>ARMOIRE CENTRAL</Text>
            <Text accessibilityRole="header" style={styles.titulo}>{tituloCategoria}</Text>
            <Text style={styles.aviso}>
              Catálogo demonstrativo com dados locais da Armoire Central. Preços de referência, sem consulta a estoque ou venda neste aplicativo.
            </Text>
            <TextInput
              accessibilityLabel="Buscar no catálogo"
              accessibilityHint="Filtra os produtos pelo nome, categoria ou descrição"
              style={styles.busca}
              value={busca}
              onChangeText={setBusca}
              placeholder="Buscar por produto ou categoria"
              placeholderTextColor="#777"
              returnKeyType="search"
              autoCapitalize="none"
            />
            <Text accessibilityRole="header" style={styles.rotuloFiltros}>FILTRAR POR CATEGORIA</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtros}
              accessible={false}
            >
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Mostrar todos os produtos"
                accessibilityHint="Remove o filtro de categoria"
                accessibilityState={{ selected: categoriaSelecionada === 'todas' }}
                style={[styles.filtro, categoriaSelecionada === 'todas' && styles.filtroAtivo]}
                onPress={() => setCategoriaSelecionada('todas')}
              >
                <Text style={[styles.filtroTexto, categoriaSelecionada === 'todas' && styles.filtroTextoAtivo]}>Todos</Text>
              </TouchableOpacity>
              {categoriasProduto.map((categoria) => {
                const selecionada = categoriaSelecionada === categoria.id;
                return (
                  <TouchableOpacity
                    key={categoria.id}
                    accessibilityRole="button"
                    accessibilityLabel={`Filtrar por ${categoria.nome}`}
                    accessibilityHint={`Mostra produtos da categoria ${categoria.nome}`}
                    accessibilityState={{ selected: selecionada }}
                    style={[styles.filtro, selecionada && styles.filtroAtivo]}
                    onPress={() => setCategoriaSelecionada(categoria.id)}
                  >
                    <Text style={[styles.filtroTexto, selecionada && styles.filtroTextoAtivo]}>{categoria.nome}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
            <Text
              accessibilityLiveRegion="polite"
              accessibilityLabel={`${produtosFiltrados.length} ${produtosFiltrados.length === 1 ? 'produto encontrado' : 'produtos encontrados'}`}
              style={styles.contagem}
            >
              {produtosFiltrados.length} {produtosFiltrados.length === 1 ? 'produto' : 'produtos'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.vazio}>
            {categoriaSelecionada === 'camisas' && !busca.trim()
              ? 'Ainda não há produtos cadastrados nesta categoria.'
              : 'Nenhum produto encontrado com esses filtros.'}
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={`Ver ${item.nome}, ${item.categoria}, ${formatarPreco(item.preco)}`}
            accessibilityHint="Abre os detalhes do produto"
            style={[styles.card, { width: larguraCard }]}
            onPress={() => router.push({ pathname: '/produto', params: { id: item.id } })}
          >
            <Image
              source={item.imagens[0]}
              style={[styles.imagem, { height: larguraCard / 0.8 }]}
              resizeMode="contain"
              accessible={false}
            />
            <Text style={styles.categoria}>{item.categoria}</Text>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.preco}>{formatarPreco(item.preco)}</Text>
            <Text style={styles.detalhes}>VER DETALHES</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  lista: { backgroundColor: '#FFF', width: '100%', maxWidth: 1100, alignSelf: 'center' },
  conteudo: { padding: 20 },
  linha: { gap: 16 },
  introducao: { marginBottom: 28 },
  overline: { fontSize: 10, letterSpacing: 3, color: '#777', marginBottom: 10 },
  titulo: { fontSize: 28, fontWeight: '500', color: '#111' },
  aviso: { fontSize: 12, lineHeight: 19, color: '#666', marginTop: 14 },
  contagem: { fontSize: 11, color: '#777', marginTop: 16 },
  busca: { minHeight: 46, borderWidth: 1, borderColor: '#D7D7D7', paddingHorizontal: 14, marginTop: 20, color: '#111', fontSize: 13 },
  rotuloFiltros: { color: '#555', fontSize: 10, fontWeight: '600', letterSpacing: 1.2, marginTop: 24, marginBottom: 10 },
  filtros: { gap: 8, paddingRight: 8, paddingBottom: 4 },
  filtro: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, borderWidth: 1, borderColor: '#D5D5D5', backgroundColor: '#FFF' },
  filtroAtivo: { borderColor: '#111', backgroundColor: '#111' },
  filtroTexto: { color: '#333', fontSize: 11, fontWeight: '500' },
  filtroTextoAtivo: { color: '#FFF' },
  vazio: { color: '#666', fontSize: 13, lineHeight: 20, paddingVertical: 28 },
  card: { marginBottom: 28 },
  imagem: { width: '100%', backgroundColor: '#F4F4F2' },
  categoria: { fontSize: 11, color: '#777', marginTop: 12 },
  nome: { fontSize: 16, fontWeight: '500', color: '#111', marginTop: 5 },
  preco: { fontSize: 14, color: '#111', marginTop: 8 },
  detalhes: { fontSize: 10, letterSpacing: 1.5, color: '#111', marginTop: 12 },
});
