import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import AppButton from '../components/AppButton';
import TelaCadastroProduto from './TelaCadastroProduto';
import Auth from '../services/auth'; 
import styles from '../styles/TelaPerfil.styles';

interface TelaPerfilProps {
  adminAutenticado: boolean;
  setAdminAutenticado: (status: boolean) => void;
  usuarioLogado: string | null;
  setUsuarioLogado: (email: string | null) => void;
  nomeUsuario: string | null;
  setNomeUsuario: (nome: string | null) => void;
}

export default function TelaPerfil({ adminAutenticado, setAdminAutenticado, usuarioLogado, setUsuarioLogado, nomeUsuario, setNomeUsuario }: TelaPerfilProps) {
  const [verFormularioProduto, setVerFormularioProduto] = useState(false);

  const fazerLogout = () => {
    setUsuarioLogado(null);
    setNomeUsuario(null);
    setAdminAutenticado(false);
    setVerFormularioProduto(false);
    Alert.alert('Sair', 'Conta desconectada com sucesso.');
  };

  if (!usuarioLogado) {
    return <Auth aoLogarSucesso={(email, isAdmin, nome) => {
      setUsuarioLogado(email);
      setAdminAutenticado(isAdmin);
      setNomeUsuario(nome);
    }} />;
  }

  if (adminAutenticado && verFormularioProduto) {
    return <TelaCadastroProduto aoVoltar={() => setVerFormularioProduto(false)} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerPerfil}>
        <View style={styles.avatar}><Text style={styles.avatarTexto}>{adminAutenticado ? '👑' : '👤'}</Text></View>
        {/* NOME DINÂMICO AQUI */}
        <Text style={styles.nomeUsuario}>{adminAutenticado ? 'Administrador' : (nomeUsuario || 'Cliente')}</Text>
        <Text style={styles.emailUsuario}>{usuarioLogado}</Text>
      </View>

      <View style={styles.opcoesContainer}>
        {adminAutenticado && (
          <TouchableOpacity style={[styles.opcao, styles.opcaoAdmin]} onPress={() => setVerFormularioProduto(true)}>
            <Text style={styles.opcaoTextoAdmin}>Painel: Cadastrar Produtos</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.opcao} onPress={() => Alert.alert('Pedidos', 'Histórico de compras limpo.')}>
          <Text style={styles.opcaoTexto}>Meus Pedidos</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.botaoSair}>
        <AppButton title="Sair da Conta" variant="outline" onPress={fazerLogout} />
      </View>
    </View>
  );
}