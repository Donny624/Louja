import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Alert, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import cartService from '../services/cartService';
import { Produto } from '../services/productService';
import styles from '../styles/TelaDetalheProduto.styles';

interface TelaDetalheProdutoProps {
  produto: Produto;
  aoVoltar: () => void;
  usuarioLogado: string | null;
}

const TAMANHOS = ['P', 'M', 'G', 'GG'];

export default function TelaDetalheProduto({ produto, aoVoltar, usuarioLogado }: TelaDetalheProdutoProps) {
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState('M');
  const [colocadoNoCarrinho, setColocadoNoCarrinho] = useState(false);

  const lidarComAdicionarAoCarrinho = async () => {
    if (!usuarioLogado) {
      Alert.alert('Atenção', 'Você precisa estar logado para adicionar itens ao carrinho.');
      return;
    }

    try {
      await cartService.adicionarAoCarrinho({
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        imagem: produto.imagem
      }, usuarioLogado);

      setColocadoNoCarrinho(true);
      
      Alert.alert(
        'Sucesso! 🛒',
        `"${produto.nome}" (Tam: ${tamanhoSelecionado}) foi adicionado ao seu carrinho!`,
        [{ text: 'Continuar Comprando' }]
      );
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível adicionar o produto ao carrinho.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <View style={styles.headerNav}>
        <TouchableOpacity style={styles.botaoVoltar} onPress={aoVoltar}>
          <Text style={styles.textoBotaoVoltar}>← Voltar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.containerImagem}>
          <Image source={{ uri: produto.imagem }} style={styles.imagem} resizeMode="cover" />
        </View>

        <View style={styles.blocoInfo}>
          <Text style={styles.nome}>{produto.nome}</Text>
          <Text style={styles.preco}>R$ {produto.preco.toFixed(2).replace('.', ',')}</Text>
          
          <Text style={styles.subtitulo}>Descrição</Text>
          <Text style={styles.descricao}>
            {produto.descricao || 'Peça exclusiva da nossa coleção. Confeccionada com tecido premium de alta durabilidade e caimento perfeito.'}
          </Text>

          <Text style={styles.subtitulo}>Selecione o Tamanho</Text>
          <View style={styles.gradeTamanhos}>
            {TAMANHOS.map((tamanho) => (
              <TouchableOpacity
                key={tamanho}
                style={[
                  styles.botaoTamanho,
                  tamanhoSelecionado === tamanho && styles.botaoTamanhoAtivo
                ]}
                onPress={() => setTamanhoSelecionado(tamanho)}
              >
                <Text style={[
                  styles.textoTamanho,
                  tamanhoSelecionado === tamanho && styles.textoTamanhoAtivo
                ]}>
                  {tamanho}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.containerBotaoFixo}>
        <TouchableOpacity 
          style={[styles.botaoComprar, colocadoNoCarrinho && styles.botaoComprarAdicionado]} 
          onPress={lidarComAdicionarAoCarrinho}
        >
          <Text style={styles.textoBotaoComprar}>
            {colocadoNoCarrinho ? 'Adicionado ao Carrinho' : 'Adicionar ao Carrinho'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}