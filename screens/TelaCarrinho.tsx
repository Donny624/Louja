import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, Alert } from 'react-native';
import cartService, { ItemCarrinho } from '../services/cartService';
import orderService from '../services/orderService'; 
import AppButton from '../components/AppButton';
import { useTheme } from '../context/ThemeContext';
import styles from '../styles/TelaCarrinho.styles';

interface TelaCarrinhoProps {
  usuarioLogado: string | null;
}

export default function TelaCarrinho({ usuarioLogado }: TelaCarrinhoProps) {
  const { colors } = useTheme();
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

    const sucesso = await orderService.finalizarPedido(usuarioLogado, itens, total);

    if (sucesso) {
      Alert.alert(
        'Pedido Confirmado!',
        'Seu pedido foi finalizado com sucesso.',
        [{ text: 'OK', onPress: () => {
          setItens([]);
          setTotal(0);
        }}]
      );
    } else {
      Alert.alert('Erro', 'Não foi possível finalizar o pedido. Tente novamente.');
    }
  };

  if (itens.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={[styles.titulo, { color: colors.text, textAlign: 'center', marginBottom: 10 }]}>
          Seu carrinho está vazio
        </Text>
        <Text style={{ color: colors.text + '90', fontSize: 16 }}>
          Adicione peças incríveis da nossa vitrine!
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.titulo, { color: colors.text }]}>Meu Carrinho</Text>
      
      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={[styles.cardItem, { backgroundColor: colors.tabBar }]}>
            <Image source={{ uri: item.imagem }} style={styles.imagemProduto} />
            <View style={styles.infoProduto}>
              <Text style={[styles.nomeProduto, { color: colors.text }]} numberOfLines={1}>
                {item.nome}
              </Text>
              <Text style={[styles.precoProduto, { color: colors.tabActive }]}>
                R$ {item.preco.toFixed(2).replace('.', ',')}
              </Text>
              
              <View style={styles.seletorQuantidade}>
                <TouchableOpacity 
                  style={[styles.botaoQtd, { borderColor: colors.text + '30' }]} 
                  onPress={() => alterarQuantidade(item.id, 'diminuir')}
                >
                  <Text style={[styles.textoBotaoQtd, { color: colors.text }]}>-</Text>
                </TouchableOpacity>
                
                <Text style={[styles.numeroQtd, { color: colors.text }]}>{item.quantidade}</Text>
                
                <TouchableOpacity 
                  style={[styles.botaoQtd, { borderColor: colors.text + '30' }]} 
                  onPress={() => alterarQuantidade(item.id, 'aumentar')}
                >
                  <Text style={[styles.textoBotaoQtd, { color: colors.text }]}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
      
      <View style={[styles.rodape, { backgroundColor: colors.background, borderTopColor: colors.tabBar }]}>
        <View style={styles.linhaTotal}>
          <Text style={[styles.textoTotal, { color: colors.text }]}>Total:</Text>
          <Text style={[styles.valorTotal, { color: colors.tabActive }]}>
            R$ {total.toFixed(2).replace('.', ',')}
          </Text>
        </View>
        <AppButton title="Finalizar Pedido" onPress={finalizarCompra} />
      </View>
    </View>
  );
}