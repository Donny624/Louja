import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, ScrollView } from 'react-native';
import productService, { Produto } from '../services/productService';
import AppTextInput from '../components/AppTextInput';
import styles from '../styles/TelaEditarProduto.styles';

interface TelaEditarProdutoProps {
  produto: Produto;
  aoSalvar: () => void;
  aoVoltar: () => void;
}

export default function TelaEditarProduto({ produto, aoSalvar, aoVoltar }: TelaEditarProdutoProps) {
  const [nome, setNome] = useState(produto.nome);
  const [preco, setPreco] = useState(produto.preco.toString());
  const [categoria, setCategoria] = useState(produto.categoria);
  const [imagem, setImagem] = useState(produto.imagem);

  const lidarComGuardar = async () => {
    if (!nome || !preco || !categoria || !imagem) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }
    const precoNumerico = parseFloat(preco.replace(',', '.'));

    if (isNaN(precoNumerico)) {
      Alert.alert('Erro', 'Preço inválido. Use formato numérico (ex: 159.90)');
      return;
    }

    await productService.atualizarProduto(produto.id, {
      nome,
      preco: precoNumerico,
      categoria,
      imagem
    });

    Alert.alert('Sucesso', 'Produto atualizado com sucesso! ✨', [
      { text: 'OK', onPress: aoSalvar }
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={aoVoltar} style={styles.botaoVoltar}>
          <Text style={styles.setaVoltar}>←</Text>
        </TouchableOpacity>
        <Text style={styles.tituloHeader}>Editar Produto</Text>
      </View>

      <ScrollView contentContainerStyle={styles.formulario} showsVerticalScrollIndicator={false}>
        <AppTextInput 
          label="Nome do Produto" 
          value={nome} 
          onChangeText={setNome} 
          placeholder="Ex: Vestido Midi" 
        />

        <AppTextInput 
          label="Preço" 
          value={preco} 
          onChangeText={setPreco} 
          placeholder="Ex: 159.90" 
          keyboardType="numeric"
        />

        <AppTextInput 
          label="Categoria" 
          value={categoria} 
          onChangeText={setCategoria} 
          placeholder="Vestidos, Jeans, etc." 
        />

        <AppTextInput 
          label="URL da Imagem" 
          value={imagem} 
          onChangeText={setImagem} 
          placeholder="https://..." 
          multiline={true}
        />

        <TouchableOpacity style={styles.botaoSalvar} activeOpacity={0.8} onPress={lidarComGuardar}>
          <Text style={styles.textoBotao}>Guardar Alterações</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}