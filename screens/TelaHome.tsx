import React, { useState, useEffect } from 'react';
import { 
  Text, View, TouchableOpacity, FlatList, 
  Image, StatusBar, Dimensions 
} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import productService, { Produto } from '../services/productService'; 
import styles from '../styles/TelaHome.styles';
import TelaEditarProduto from './TelaEditarProduto';

const { width: LARGURA_TELA } = Dimensions.get('window');
const CATEGORIAS = ['Novidades', 'Tops', 'Biquinis', 'Maiôs', 'Shorts'];

interface TelaHomeProps {
  aoSelecionarProduto: (produto: Produto) => void;
  isAdmin: boolean;
}

const BANNERS_DESTAQUE = [
  { id: 'b1', imagem: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800', titulo: 'Coleção Inverno' },
  { id: 'b2', imagem: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=800', titulo: 'Até 50% OFF em Ropas Sociais' },
  { id: 'b3', imagem: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800', titulo: 'Novidades da Semana' },
];

export default function TelaHome({ aoSelecionarProduto, isAdmin }: TelaHomeProps) {
  const [todosProdutos, setTodosProdutos] = useState<Produto[]>([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState('Novidades');
  const [produtoEmEdicao, setProdutoEmEdicao] = useState<Produto | null>(null);

  const carregarProdutos = async () => {
    try {
      const lista = await productService.buscarProdutos();
      setTodosProdutos(lista || []);
    } catch (error) {
      console.error("Erro ao carregar produtos:", error);
    }
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  const produtosFiltrados = todosProdutos.filter(p => {
    return categoriaAtiva === 'Novidades' || p.categoria === categoriaAtiva;
  });

  if (produtoEmEdicao !== null) {
    return (
      <TelaEditarProduto 
        produto={produtoEmEdicao}
        aoVoltar={() => setProdutoEmEdicao(null)}
        aoSalvar={() => {
          setProdutoEmEdicao(null);
          carregarProdutos();
        }}
      />
    );
  }

  const renderHeaderComponent = () => (
    <View>
      <View style={styles.containerCarrossel}>
        <Carousel
          loop
          width={LARGURA_TELA}
          height={170}
          autoPlay={true}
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

      <Text style={[styles.secaoTitulo, { marginTop: 10 }]}>Categorias</Text>
      <View style={styles.categoriasContainer}>
        {CATEGORIAS.map((cat) => (
          <TouchableOpacity 
            key={cat} 
            onPress={() => setCategoriaAtiva(cat)} 
            style={[styles.categoriaBotao, categoriaAtiva === cat && styles.categoriaBotaoAtivo]}
          >
            <Text style={[styles.categoriaTexto, categoriaAtiva === cat && styles.categoriaTextoAtivo]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <Text style={styles.logo}>FilFil</Text>
      </View>

      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        ListHeaderComponent={renderHeaderComponent}
        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 16 }}
        renderItem={({ item }) => {
          if (!item) return null;
          
          return (
            <TouchableOpacity style={styles.produtoCard} onPress={() => aoSelecionarProduto(item)}>
              <View style={styles.produtoImagemContainer}>
                <Image source={{ uri: item.imagem }} style={styles.produtoImagem} />
                {isAdmin && (
                  <View style={{ position: 'absolute', top: 8, right: 8, zIndex: 999 }}>
                    <TouchableOpacity style={styles.botaoAcaoAdmin} onPress={() => setProdutoEmEdicao(item)}>
                      <Text style={{ fontSize: 14 }}>✏️</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
              <Text style={styles.produtoNome} numberOfLines={1}>{item.nome}</Text>
              <Text style={styles.produtoPreco}>
                R$ {typeof item.preco === 'number' ? item.preco.toFixed(2) : '0.00'}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}