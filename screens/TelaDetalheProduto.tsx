import React, { useState } from 'react';
import { Text, View, Image, TouchableOpacity, ScrollView, Alert, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import cartService from '../services/cartService';
import { Produto } from '../services/productService';
import { useTheme } from '../context/ThemeContext';
import styles from '../styles/TelaDetalheProduto.styles';

interface TelaDetalheProdutoProps {
  produto: Produto;
  aoVoltar: () => void;
  usuarioLogado: string | null;
}

const TAMANHOS = ['P', 'M', 'G', 'GG'];

export default function TelaDetalheProduto({ produto, aoVoltar, usuarioLogado }: TelaDetalheProdutoProps) {
  const { colors, theme } = useTheme();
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
        'Sucesso!',
        `"${produto.nome}" (Tam: ${tamanhoSelecionado}) foi adicionado ao seu carrinho!`,
        [{ text: 'Continuar Comprando' }]
      );
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível adicionar o produto ao carrinho.');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === 'light' ? 'dark-content' : 'light-content'} />
      
      <View style={[styles.headerNav, { backgroundColor: colors.background, borderBottomColor: colors.text + '10' }]}>
        <TouchableOpacity style={styles.botaoVoltar} onPress={aoVoltar}>
          <Text style={[styles.textoBotaoVoltar, { color: colors.text }]}>← Voltar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.containerImagem}>
          <Image source={{ uri: produto.imagem }} style={styles.imagem} resizeMode="cover" />
        </View>

        <View style={styles.blocoInfo}>
          <Text style={[styles.nome, { color: colors.text }]}>{produto.nome}</Text>
          <Text style={[styles.preco, { color: colors.text }]}>R$ {produto.preco.toFixed(2).replace('.', ',')}</Text>
          
          <Text style={[styles.subtitulo, { color: colors.text }]}>Descrição</Text>
          <Text style={[styles.descricao, { color: colors.text }]}>
            {produto.descricao || 'Peça exclusiva da nossa coleção. Confeccionada com tecido premium de alta durabilidade e caimento perfeito.'}
          </Text>

          <Text style={[styles.subtitulo, { color: colors.text }]}>Selecione o Tamanho</Text>
          <View style={styles.gradeTamanhos}>
            {TAMANHOS.map((tamanho) => (
              <TouchableOpacity
                key={tamanho}
                style={[
                  styles.botaoTamanho,
                  { 
                    backgroundColor: tamanhoSelecionado === tamanho ? colors.tabActive : colors.tabBar,
                    borderColor: tamanhoSelecionado === tamanho ? colors.tabActive : colors.text + '20'
                  }
                ]}
                onPress={() => setTamanhoSelecionado(tamanho)}
              >
                <Text style={[
                  styles.textoTamanho,
                  { color: tamanhoSelecionado === tamanho ? colors.background : colors.text }
                ]}>
                  {tamanho}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.containerBotaoFixo, { backgroundColor: colors.background, borderTopColor: colors.text + '10' }]}>
        <TouchableOpacity 
          style={[
            styles.botaoComprar, 
            { backgroundColor: colocadoNoCarrinho ? '#28a745' : colors.text }
          ]} 
          onPress={lidarComAdicionarAoCarrinho}
        >
          <Text style={[styles.textoBotaoComprar, { color: colors.background }]}>
            {colocadoNoCarrinho ? 'Adicionado ao Carrinho' : 'Adicionar ao Carrinho'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}