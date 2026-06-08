import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, Alert } from 'react-native';
import cartService, { ItemCarrinho } from '../services/cartService';
import AppButton from '../components/AppButton';
import styles from '../styles/TelaCarrinho.styles';

interface TelaCarrinhoProps {
  usuarioLogado: string | null;
}

export default function TelaCarrinho({ usuarioLogado }: TelaCarrinhoProps) {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);
  const [total, setTotal] = useState(0);

  const carregarDadosCarrinho = async () => {
    if (!usuarioLogado) return;
    const dados = await cartService.buscarCarrinho(usuarioLogado);
    setItens(dados);
    calcularTotal(dados);
  };

  const calcularTotal = (lista: ItemCarrinho[]) => {
    const soma = lista.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
    setTotal(soma);
  };

  useEffect(() => {
    carregarDadosCarrinho();
  }, [usuarioLogado]);

  const alterarQuantidade = async (id: string, acao: 'aumentar' | 'diminuir') => {
    if (!usuarioLogado) return;
    const novoCarrinho = await cartService.atualizarQuantidade(id, acao, usuarioLogado);
    setItens(novoCarrinho);
    calcularTotal(novoCarrinho);
  };

  const finalizarCompra = async () => {
    if (!usuarioLogado) return;
    Alert.alert(
      'Compra Finalizada!',
      `Obrigado por comprar conosco.\nTotal: R$ ${total.toFixed(2).replace('.', ',')}`,
      [{ text: 'OK', onPress: async () => {
        await cartService.limparCarrinho(usuarioLogado);
        setItens([]);
        setTotal(0);
      }}]
    );
  };

  if (!usuarioLogado) {
    return (
      <View style={styles.containerVazio}>
        <Text style={styles.textoVazio}>Faça login para ver seu carrinho</Text>
      </View>
    );
  }

  if (itens.length === 0) {
    return (
      <View style={styles.containerVazio}>
        <Text style={styles.emojiVazio}>🛍️</Text>
        <Text style={styles.textoVazio}>Seu carrinho está vazio</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Carrinho</Text>
      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.cardItem}>
            <Image source={{ uri: item.imagem }} style={styles.imagemProduto} />
            <View style={styles.infoProduto}>
              <Text style={styles.nomeProduto} numberOfLines={1}>{item.nome}</Text>
              <Text style={styles.precoProduto}>R$ {item.preco.toFixed(2).replace('.', ',')}</Text>
              <View style={styles.seletorQuantidade}>
                <TouchableOpacity style={styles.botaoQtd} onPress={() => alterarQuantidade(item.id, 'diminuir')}>
                  <Text style={styles.textoBotaoQtd}>-</Text>
                </TouchableOpacity>
                <Text style={styles.numeroQtd}>{item.quantidade}</Text>
                <TouchableOpacity style={styles.botaoQtd} onPress={() => alterarQuantidade(item.id, 'aumentar')}>
                  <Text style={styles.textoBotaoQtd}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
      <View style={styles.rodape}>
        <View style={styles.linhaTotal}>
          <Text style={styles.textoTotal}>Total:</Text>
          <Text style={styles.valorTotal}>R$ {total.toFixed(2).replace('.', ',')}</Text>
        </View>
        <AppButton title="Finalizar Pedido" onPress={finalizarCompra} />
      </View>
    </View>
  );
}