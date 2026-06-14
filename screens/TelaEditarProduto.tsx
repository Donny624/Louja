import React, { useState } from 'react';
import { Text, View, TouchableOpacity, Alert, ScrollView } from 'react-native';
import productService, { Produto } from '../services/productService';
import AppTextInput from '../components/AppTextInput';
import styles from '../styles/TelaEditarProduto.styles';
import { useTheme } from '../context/ThemeContext';

interface TelaEditarProdutoProps {
  produto: Produto;
  aoSalvar: () => void;
  aoVoltar: () => void;
}

export default function TelaEditarProduto({ produto, aoSalvar, aoVoltar }: TelaEditarProdutoProps) {
  const { colors } = useTheme();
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

    Alert.alert('Sucesso', 'Produto updated com sucesso!', [
      { text: 'OK', onPress: aoSalvar }
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderColor: colors.tabBar }]}>
        <TouchableOpacity onPress={aoVoltar} style={styles.botaoVoltar}>
          <Text style={[styles.setaVoltar, { color: colors.text }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.tituloHeader, { color: colors.text }]}>Editar Produto</Text>
      </View>

      <ScrollView contentContainerStyle={styles.formulario} showsVerticalScrollIndicator={false}>
        <AppTextInput 
          label="Nome do Produto" 
          value={nome} 
          onChangeText={setNome} 
          placeholder="Ex: Vestido Floral" 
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

        <TouchableOpacity 
          style={[styles.botaoSalvar, { backgroundColor: colors.text }]} 
          activeOpacity={0.8} 
          onPress={lidarComGuardar}
        >
          <Text style={[styles.textoBotao, { color: colors.background }]}>Guardar Alterações</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}