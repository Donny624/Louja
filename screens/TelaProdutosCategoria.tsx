import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, FlatList, Image, Alert } from 'react-native';
import productService, { Produto } from '../services/productService';
import TelaEditarProduto from './TelaEditarProduto';
import styles from '../styles/TelaProdutosCategoria.styles';

interface TelaProdutosCategoriaProps {
  categoria: string;
  tituloVisual: string;
  isAdmin: boolean;
  aoVoltar: () => void;
}

export default function TelaProdutosCategoria({ 
  categoria, 
  tituloVisual, 
  isAdmin, 
  aoVoltar 
}: TelaProdutosCategoriaProps) {
  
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
    <View style={styles.container}>
      <View style={styles.headerInterno}>
        <TouchableOpacity onPress={aoVoltar} style={styles.botaoVoltar}>
          <Text style={styles.setaVoltar}>←</Text>
        </TouchableOpacity>
        <Text style={styles.tituloCategoria} numberOfLines={1}>{tituloVisual}</Text>
      </View>

      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gradeContainer}
        columnWrapperStyle={styles.linhaProdutos}
        renderItem={({ item }) => (
          <View style={styles.produtoCard}>
            <View style={styles.produtoImagemContainer}>
              <Image source={{ uri: item.imagem }} style={styles.produtoImagem} />
              
              {isAdmin && (
                <View style={styles.containerAcoesAdmin}>
                  <TouchableOpacity 
                    style={styles.botaoAcaoAdmin}
                    onPress={() => setProdutoEmEdicao(item)}
                  >
                    <Text style={{ fontSize: 14 }}>✏️</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={[styles.botaoAcaoAdmin, { backgroundColor: '#fff0f0' }]}
                    onPress={() => lidarComDeletar(item.id, item.nome)}
                  >
                    <Text style={{ fontSize: 14 }}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
            <Text style={styles.produtoNome} numberOfLines={1}>{item.nome}</Text>
            <Text style={styles.produtoPreco}>R$ {typeof item.preco === 'number' ? item.preco.toFixed(2) : '0.00'}</Text>
          </View>
        )}
      />
    </View>
  );
}