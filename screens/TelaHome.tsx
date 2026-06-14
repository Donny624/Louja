import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, FlatList, Image, StatusBar, Dimensions, TextInput } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { useTheme } from '../context/ThemeContext';
import productService, { Produto } from '../services/productService'; 
import styles from '../styles/TelaHome.styles';
import IconeLua from '../assets/lua.png';
import IconeSol from '../assets/sol.png';

const { width: LARGURA_TELA } = Dimensions.get('window');
const CATEGORIAS = ['Novidades', 'Vestidos', 'Blusas & Tops', 'Jeans', 'Acessórios'];

const BANNERS_DESTAQUE = [
  { id: 'b1', imagem: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800', titulo: 'Coleção Inverno' },
  { id: 'b2', imagem: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=800', titulo: 'Até 50% OFF' },
  { id: 'b3', imagem: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800', titulo: 'Novidades' },
];

export default function TelaHome({ aoSelecionarProduto }: any) {
  const { colors, theme, toggleTheme } = useTheme();
  const [todosProdutos, setTodosProdutos] = useState<Produto[]>([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState('Novidades');
  const [termoBusca, setTermoBusca] = useState('');

  const carregarProdutos = async () => {
    try {
      const lista = await productService.buscarProdutos();
      setTodosProdutos(lista || []);
    } catch (error) {
      console.error("Erro ao carregar produtos:", error);
    }
  };

  useEffect(() => { carregarProdutos(); }, []);

  const produtosFiltrados = todosProdutos.filter(p => {
    const categoriaMatch = categoriaAtiva === 'Novidades' || p.categoria === categoriaAtiva;
    const buscaMatch = p.nome.toLowerCase().includes(termoBusca.toLowerCase());
    return categoriaMatch && buscaMatch;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === 'light' ? 'dark-content' : 'light-content'} />
      
      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{ paddingTop: 20 }}
        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 16 }}
        
        ListHeaderComponent={
          <View>
            <View style={{ 
              flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
              paddingHorizontal: 20, marginTop: 40, marginBottom: 10 
            }}>
              <Text style={{ fontSize: 28, fontWeight: 'bold', color: colors.text }}>FilFil</Text>
              <TouchableOpacity onPress={toggleTheme} style={{ padding: 5 }}>
                <Image 
                  source={theme === 'light' ? IconeLua : IconeSol} 
                  style={{ width: 24, height: 24, resizeMode: 'contain' }} 
                />
              </TouchableOpacity>
            </View>

            <TextInput 
              style={{ backgroundColor: colors.tabBar, color: colors.text, marginHorizontal: 16, marginTop: 10, padding: 12, borderRadius: 20, borderWidth: 1, borderColor: colors.text + '20' }}
              placeholder="Buscar produto..."
              placeholderTextColor={colors.text + '80'}
              value={termoBusca}
              onChangeText={setTermoBusca}
            />

            <View style={styles.containerCarrossel}>
              <Carousel
                loop width={LARGURA_TELA} height={170} autoPlay={true}
                data={BANNERS_DESTAQUE}
                renderItem={({ item }) => (
                  <View style={styles.cardBanner}>
                    <Image source={{ uri: item.imagem }} style={styles.imagemBanner} />
                    <View style={styles.mascaraBanner}>
                      <Text style={styles.tituloBanner}>{item.titulo}</Text>
                    </View>
                  </View>
                )}
              />
            </View>

            <Text style={[styles.secaoTitulo, { marginTop: 10, color: colors.text }]}>Categorias</Text>
            <View style={styles.categoriasContainer}>
              {CATEGORIAS.map((cat) => (
                <TouchableOpacity 
                  key={cat} 
                  onPress={() => setCategoriaAtiva(cat)} 
                  style={[styles.categoriaBotao, { backgroundColor: categoriaAtiva === cat ? colors.tabActive : colors.tabBar, borderColor: categoriaAtiva === cat ? colors.tabActive : colors.text + '20' }]}
                >
                  <Text style={{ color: categoriaAtiva === cat ? colors.background : colors.text }}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.produtoCard, { backgroundColor: colors.tabBar }]} 
            onPress={() => aoSelecionarProduto(item)}
            activeOpacity={0.8}
          >
            <View style={styles.produtoImagemContainer}>
              <Image source={{ uri: item.imagem }} style={styles.produtoImagem} />
            </View>
            <Text style={[styles.produtoNome, { color: colors.text }]} numberOfLines={1}>{item.nome}</Text>
            <Text style={[styles.produtoPreco, { color: colors.text }]}>
              R$ {typeof item.preco === 'number' ? item.preco.toFixed(2) : '0.00'}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}