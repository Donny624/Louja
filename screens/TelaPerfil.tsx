import React, { useState } from 'react';
import { Text, View, TouchableOpacity, Alert, Image } from 'react-native';
import AppButton from '../components/AppButton';
import TelaCadastroProduto from './TelaCadastroProduto';
import TelaMeusPedidos from './TelaMeusPedidos';
import Auth from '../services/auth'; 
import styles from '../styles/TelaPerfil.styles';
import { useTheme } from '../context/ThemeContext'; 

interface TelaPerfilProps {
  adminAutenticado: boolean;
  setAdminAutenticado: (status: boolean) => void;
  usuarioLogado: string | null;
  setUsuarioLogado: (email: string | null) => void;
  nomeUsuario: string | null;
  setNomeUsuario: (nome: string | null) => void;
}

export default function TelaPerfil({ adminAutenticado, setAdminAutenticado, usuarioLogado, setUsuarioLogado, nomeUsuario, setNomeUsuario }: TelaPerfilProps) {
  const { colors } = useTheme(); 
  const [verFormularioProduto, setVerFormularioProduto] = useState(false);
  const [verPedidos, setVerPedidos] = useState(false); 

  const fazerLogout = () => {
    setUsuarioLogado(null);
    setNomeUsuario(null);
    setAdminAutenticado(false);
    setVerFormularioProduto(false);
    setVerPedidos(false); 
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

  if (verPedidos && usuarioLogado) {
    return <TelaMeusPedidos emailUsuario={usuarioLogado} aoVoltar={() => setVerPedidos(false)} />;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerPerfil}>
        
        <View style={styles.avatar}>
          <Image 
            source={require('../assets/utilizador.png')} 
            style={{ width: 80, height: 80, borderRadius: 40 }}
            resizeMode="cover"
          />
        </View>

        <Text style={[styles.nomeUsuario, { color: colors.text }]}>
          {adminAutenticado ? 'Administrador' : (nomeUsuario || 'Cliente')}
        </Text>
        <Text style={[styles.emailUsuario, { color: colors.text + '90' }]}>
          {usuarioLogado}
        </Text>
      </View>

      <View style={styles.opcoesContainer}>
        {adminAutenticado && (
          <TouchableOpacity 
            style={[styles.opcao, { backgroundColor: colors.tabBar }]} 
            onPress={() => setVerFormularioProduto(true)}
          >
            <Text style={[styles.opcaoTextoAdmin, { color: colors.text }]}>
              Painel: Cadastrar Produtos
            </Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity 
          style={[styles.opcao, { backgroundColor: colors.tabBar }]} 
          onPress={() => setVerPedidos(true)}
        >
          <Text style={[styles.opcaoTexto, { color: colors.text }]}>
            Meus Pedidos
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.botaoSair}>
        <AppButton title="Sair da Conta" variant="outline" onPress={fazerLogout} />
      </View>
    </View>
  );
}