import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import TelaProdutosCategoria from './TelaProdutosCategoria';
import styles from '../styles/TelaMenu.styles';

const DEPARTAMENTOS = [
  { id: '1', nomeExibicao: 'Novidades', filtroInterno: 'Novidades' },
  { id: '2', nomeExibicao: 'Vestidos', filtroInterno: 'Vestidos' },
  { id: '3', nomeExibicao: 'Blusas & Tops', filtroInterno: 'Blusas & Tops' },
  { id: '4', nomeExibicao: 'Jeans', filtroInterno: 'Jeans' },
  { id: '5', nomeExibicao: 'Alfaiataria', filtroInterno: 'Alfaiataria' },
  { id: '6', nomeExibicao: 'Acessórios', filtroInterno: 'Acessórios' },
];

interface TelaMenuProps {
  isAdmin?: boolean;
}

export default function TelaMenu({ isAdmin = false }: TelaMenuProps) {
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
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Departamentos</Text>
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.lista}>
        {DEPARTAMENTOS.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.linhaItem}
            activeOpacity={0.7}
            onPress={() => lidarComSelecao(item.filtroInterno, item.nomeExibicao)}
          >
            <Text style={styles.textoItem}>{item.nomeExibicao}</Text>
            <Text style={styles.setinha}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}