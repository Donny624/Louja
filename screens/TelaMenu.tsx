import React, { useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import TelaProdutosCategoria from './TelaProdutosCategoria';
import styles from '../styles/TelaMenu.styles';
import { Produto } from '../services/productService';
import { useTheme } from '../context/ThemeContext';

const DEPARTAMENTOS = [
  { id: '1', nomeExibicao: 'Novidades', filtroInterno: 'Novidades' },
  { id: '2', nomeExibicao: 'Vestidos', filtroInterno: 'Vestidos' },
  { id: '3', nomeExibicao: 'Blusas & Tops', filtroInterno: 'Blusas & Tops' },
  { id: '4', nomeExibicao: 'Jeans', filtroInterno: 'Jeans' },
  { id: '5', nomeExibicao: 'Acessórios', filtroInterno: 'Acessórios' },
];

interface TelaMenuProps {
  isAdmin?: boolean;
  usuarioLogado: string | null;
  aoSelecionarProduto: (produto: Produto) => void;
}

export default function TelaMenu({ 
  isAdmin = false, 
  usuarioLogado, 
  aoSelecionarProduto 
}: TelaMenuProps) {
  
  const { colors } = useTheme();
  const [categoriaAtiva, setCategoriaAtiva] = useState<string | null>(null);
  const [nomeExibicaoAtivo, setNomeExibicaoAtivo] = useState<string>('');

  const lidarComSelecao = (filtro: string, nomeExibicao: string) => {
    setCategoriaAtiva(filtro);
    setNomeExibicaoAtivo(nomeExibicao);
  };

  if (categoriaAtiva !== null) {
    return (
      <TelaProdutosCategoria 
        categoria={categoriaAtiva}
        tituloVisual={nomeExibicaoAtivo}
        isAdmin={isAdmin}
        aoVoltar={() => setCategoriaAtiva(null)}
        usuarioLogado={usuarioLogado}
        aoSelecionarProduto={aoSelecionarProduto}
      />
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.titulo, { color: colors.text }]}>Departamentos</Text>
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.lista}>
        {DEPARTAMENTOS.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={[styles.linhaItem, { backgroundColor: colors.tabBar }]}
            activeOpacity={0.7}
            onPress={() => lidarComSelecao(item.filtroInterno, item.nomeExibicao)}
          >
            <Text style={[styles.textoItem, { color: colors.text }]}>{item.nomeExibicao}</Text>
            <Text style={[styles.setinha, { color: colors.text + '80' }]}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}