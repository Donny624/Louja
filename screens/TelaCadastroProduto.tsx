import React, { useState } from 'react';
import { Text, View, TextInput, Alert, ScrollView, TouchableOpacity } from 'react-native';
import productService from '../services/productService';
import AppButton from '../components/AppButton';
import { useTheme } from '../context/ThemeContext'; 
import styles from '../styles/TelaCadastroProduto.styles';

const CATEGORIAS = ['Vestidos', 'Blusas & Tops', 'Jeans', 'Acessórios'];

interface TelaCadastroProdutoProps {
  aoVoltar: () => void;
}

export default function TelaCadastroProduto({ aoVoltar }: TelaCadastroProdutoProps) {
  const { colors } = useTheme(); 
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [imagem, setImagem] = useState('');
  const [categoria, setCategoria] = useState('Vestidos');
  const [descricao, setDescricao] = useState('');
  const [salvando, setSalvando] = useState(false);

  const lidarComSalvar = async () => {
    if (!nome || !preco || !imagem) {
      Alert.alert('Erro', 'Preencha os campos obrigatórios!');
      return;
    }

    setSalvando(true);
    const precoNumerico = parseFloat(preco.replace(',', '.'));

    if (isNaN(precoNumerico)) {
      Alert.alert('Erro', 'Por favor, insira um preço válido.');
      setSalvando(false);
      return;
    }

    const sucesso = await productService.salvarProduto({
      nome: nome.trim(),
      preco: precoNumerico, 
      imagem: imagem.trim(),
      categoria: categoria,
      descricao: descricao.trim() || undefined
    });

    setSalvando(false);

    if (sucesso) {
      Alert.alert('Sucesso! 🎉', 'Produto cadastrado.', [
        { text: 'OK', onPress: aoVoltar }
      ]);
    } else {
      Alert.alert('Erro', 'Não foi possível salvar o produto.');
    }
  };

  return (
    <ScrollView 
      contentContainerStyle={[styles.container, { backgroundColor: colors.background }]} 
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.titulo, { color: colors.text }]}>Novo Produto</Text>
      
      <Text style={[styles.label, { color: colors.text }]}>Nome do Produto *</Text>
      <TextInput 
        style={[styles.input, { backgroundColor: colors.tabBar, color: colors.text, borderColor: colors.text + '20' }]} 
        value={nome} 
        onChangeText={setNome} 
        placeholder="Ex: Vestido Floral"
        placeholderTextColor={colors.text + '60'}
      />

      <Text style={[styles.label, { color: colors.text }]}>Preço *</Text>
      <TextInput 
        style={[styles.input, { backgroundColor: colors.tabBar, color: colors.text, borderColor: colors.text + '20' }]} 
        placeholder="Ex: 159.90" 
        placeholderTextColor={colors.text + '60'}
        keyboardType="decimal-pad" 
        value={preco} 
        onChangeText={setPreco} 
      />

      <Text style={[styles.label, { color: colors.text }]}>URL da Imagem *</Text>
      <TextInput 
        style={[styles.input, { backgroundColor: colors.tabBar, color: colors.text, borderColor: colors.text + '20' }]} 
        value={imagem} 
        onChangeText={setImagem} 
        autoCapitalize="none" 
        placeholder="https://exemplo.com/foto.jpg"
        placeholderTextColor={colors.text + '60'}
      />

      <Text style={[styles.label, { color: colors.text }]}>Descrição</Text>
      <TextInput 
        style={[styles.input, styles.inputGrande, { backgroundColor: colors.tabBar, color: colors.text, borderColor: colors.text + '20' }]} 
        multiline 
        value={descricao} 
        onChangeText={setDescricao} 
        placeholder="Detalhes sobre o produto..."
        placeholderTextColor={colors.text + '60'}
      />

      <Text style={[styles.label, { color: colors.text }]}>Categoria *</Text>
      <View style={styles.gradeCategorias}>
        {CATEGORIAS.map((cat) => (
          <TouchableOpacity 
            key={cat} 
            style={[
              styles.botaoCat, 
              { 
                backgroundColor: categoria === cat ? colors.tabActive : colors.tabBar, 
                borderColor: categoria === cat ? colors.tabActive : colors.text + '20' 
              }
            ]} 
            onPress={() => setCategoria(cat)}
          >
            <Text style={[
              styles.textoCat, 
              { color: categoria === cat ? colors.background : colors.text }
            ]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.botoesContainer}>
        <AppButton title="Cadastrar Produto" onPress={lidarComSalvar} loading={salvando} />
        <TouchableOpacity style={styles.botaoVoltar} onPress={aoVoltar}>
          <Text style={[styles.textoVoltar, { color: colors.text + '80' }]}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}