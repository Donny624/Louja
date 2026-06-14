import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, FlatList, Image, Alert } from 'react-native';
import productService, { Produto } from '../services/productService';
import TelaEditarProduto from './TelaEditarProduto';
import styles from '../styles/TelaProdutosCategoria.styles';
import { useTheme } from '../context/ThemeContext'; 
import IconeLapis from '../assets/lapis.png';
import IconeLixeira from '../assets/lixeira.png';

interface TelaProdutosCategoriaProps {
  categoria: string;
  tituloVisual: string;
  isAdmin: boolean;
  aoVoltar: () => void;
  usuarioLogado: string | null;
  aoSelecionarProduto: (produto: Produto) => void;
}

export default function TelaProdutosCategoria({ 
  categoria, 
  tituloVisual, 
  isAdmin, 
  aoVoltar,
  usuarioLogado,
  aoSelecionarProduto
}: TelaProdutosCategoriaProps) {
  
  const { colors } = useTheme(); 
  const [produtosFiltrados, setProdutosFiltrados] = useState<Produto[]>([]);
  const [produtoEmEdicao, setProdutoEmEdicao] = useState<Produto | null>(null);

  const carregarProdutosDestaCategoria = async () => {
    const todos = await productService.buscarProdutos();
    const filtrados = categoria === 'Novidades' ? todos : todos.filter(p => p.categoria === categoria);
    setProdutosFiltrados(filtrados);
  };

  useEffect(() => {
    carregarProdutosDestaCategoria();
  }, [categoria]);

  const lidarComDeletar = (id: string, nome: string) => {
    Alert.alert('Remover', `Deseja tirar "${nome}" da vitrine?`, [
      { text: 'Cancelar', style: 'cancel' },
      { 
        text: 'Remover', 
        style: 'destructive', 
        onPress: async () => { 
          await productService.deletarProduto(id); 
          carregarProdutosDestaCategoria(); 
        } 
      }
    ]);
  };

  if (produtoEmEdicao !== null) {
    return (
      <TelaEditarProduto 
        produto={produtoEmEdicao}
        aoVoltar={() => setProdutoEmEdicao(null)}
        aoSalvar={() => {
          setProdutoEmEdicao(null);
          carregarProdutosDestaCategoria();
        }}
      />
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerInterno}>
        <TouchableOpacity onPress={aoVoltar} style={styles.botaoVoltar}>
          <Text style={[styles.setaVoltar, { color: colors.text }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.tituloCategoria, { color: colors.text }]} numberOfLines={1}>
          {tituloVisual}
        </Text>
      </View>

      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gradeContainer}
        columnWrapperStyle={styles.linhaProdutos}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.produtoCard, { backgroundColor: colors.tabBar }]}
            activeOpacity={0.8}
            onPress={() => aoSelecionarProduto(item)} 
          >
            <View style={styles.produtoImagemContainer}>
              <Image source={{ uri: item.imagem }} style={styles.produtoImagem} />
              
              {isAdmin && (
                <View style={styles.containerAcoesAdmin}>
                  <TouchableOpacity 
                    style={[styles.botaoAcaoAdmin, { backgroundColor: colors.background }]}
                    onPress={() => setProdutoEmEdicao(item)}
                  >
                    <Image 
                      source={IconeLapis} 
                      style={{ width: 16, height: 16, tintColor: colors.text }} 
                      resizeMode="contain"
                    />
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={[styles.botaoAcaoAdmin, { backgroundColor: '#fff0f0' }]}
                    onPress={() => lidarComDeletar(item.id, item.nome)}
                  >
                    <Image 
                      source={IconeLixeira} 
                      style={{ width: 16, height: 16, tintColor: '#d32f2f' }} 
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>
              )}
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