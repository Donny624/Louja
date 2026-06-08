import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Alert, ScrollView, TouchableOpacity } from 'react-native';
import productService from '../services/productService';
import AppButton from '../components/AppButton';
import styles from '../styles/TelaCadastroProduto.styles';

const CATEGORIAS = ['Vestidos', 'Blusas & Tops', 'Alfaiataria', 'Jeans', 'Acessórios'];

interface TelaCadastroProdutoProps {
  aoVoltar: () => void;
}

export default function TelaCadastroProduto({ aoVoltar }: TelaCadastroProdutoProps) {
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
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.titulo}>Novo Produto</Text>
      
      <Text style={styles.label}>Nome do Produto *</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} />

      <Text style={styles.label}>Preço *</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Ex: 159.90" 
        keyboardType="decimal-pad" 
        value={preco} 
        onChangeText={setPreco} 
      />

      <Text style={styles.label}>URL da Imagem *</Text>
      <TextInput style={styles.input} value={imagem} onChangeText={setImagem} autoCapitalize="none" />

      <Text style={styles.label}>Descrição</Text>
      <TextInput style={[styles.input, styles.inputGrande]} multiline value={descricao} onChangeText={setDescricao} />

      <Text style={styles.label}>Categoria *</Text>
      <View style={styles.gradeCategorias}>
        {CATEGORIAS.map((cat) => (
          <TouchableOpacity 
            key={cat} 
            style={[styles.botaoCat, categoria === cat && styles.botaoCatAtivo]} 
            onPress={() => setCategoria(cat)}
          >
            <Text style={[styles.textoCat, categoria === cat && styles.textoCatAtivo]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.botoesContainer}>
        <AppButton title="Cadastrar Produto" onPress={lidarComSalvar} loading={salvando} />
        <TouchableOpacity style={styles.botaoVoltar} onPress={aoVoltar}>
          <Text style={styles.textoVoltar}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
