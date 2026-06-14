import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import orderService, { Pedido } from '../services/orderService';
import styles from '../styles/TelaMeusPedidos.styles';
import { useTheme } from '../context/ThemeContext';

export default function TelaMeusPedidos({ emailUsuario, aoVoltar }: any) {
  const { colors } = useTheme();
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [pedidoSelecionado, setPedidoSelecionado] = useState<any>(null);
  const [itensDetalhe, setItensDetalhe] = useState<any[]>([]);

  useEffect(() => {
    orderService.buscarHistorico(emailUsuario).then(setPedidos);
  }, []);

  const verDetalhes = async (pedido: Pedido) => {
    const itens = await orderService.buscarItensDoPedido(pedido.id);
    setItensDetalhe(itens);
    setPedidoSelecionado(pedido);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.titulo, { color: colors.text }]}>Meus Pedidos</Text>
      
      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, { backgroundColor: colors.tabBar }]} onPress={() => verDetalhes(item)}>
            <Text style={{ color: colors.text, fontWeight: 'bold' }}>Pedido em: {item.data}</Text>
            <Text style={{ color: colors.text }}>Total: R$ {item.valor_total.toFixed(2).replace('.', ',')}</Text>
            <Text style={{ color: colors.tabActive, fontSize: 12 }}>Toque para ver itens</Text>
          </TouchableOpacity>
        )}
      />

      <Modal visible={!!pedidoSelecionado} animationType="slide" transparent>
        <View style={[styles.modalView, { backgroundColor: colors.background }]}>
          <Text style={[styles.titulo, { color: colors.text }]}>Itens do Pedido</Text>
          <FlatList
            data={itensDetalhe}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.itemRow}>
                <Text style={{ color: colors.text }}>{item.quantidade}x {item.produto_nome}</Text>
                <Text style={{ color: colors.text }}>R$ {item.preco.toFixed(2)}</Text>
              </View>
            )}
          />
          <TouchableOpacity onPress={() => setPedidoSelecionado(null)} style={styles.botaoVoltar}>
            <Text style={{ color: colors.text }}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      <TouchableOpacity onPress={aoVoltar} style={styles.botaoVoltar}><Text style={{ color: colors.text }}>Voltar</Text></TouchableOpacity>
    </View>
  );
}
