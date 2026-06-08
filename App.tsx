import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { inicializarBanco } from './database/BaseDados';
import { Produto } from './services/productService'; 

import TelaHome from './screens/TelaHome';
import TelaMenu from './screens/TelaMenu'; 
import TelaCarrinho from './screens/TelaCarrinho'; 
import TelaPerfil from './screens/TelaPerfil'; 
import TelaDetalheProduto from './screens/TelaDetalheProduto';

export default function App() {
  const [tabAtiva, setTabAtiva] = useState('home');
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(null);
  
  const [estaLogadoComoAdmin, setEstaLogadoComoAdmin] = useState(false);
  const [usuarioLogado, setUsuarioLogado] = useState<string | null>(null);
  const [nomeUsuario, setNomeUsuario] = useState<string | null>(null);

  useEffect(() => {
    inicializarBanco();
  }, []);

  const renderizarTela = () => {
    if (produtoSelecionado) {
      return (
        <TelaDetalheProduto 
          produto={produtoSelecionado} 
          aoVoltar={() => setProdutoSelecionado(null)}
          usuarioLogado={usuarioLogado}
        />
      );
    }

    switch (tabAtiva) {
      case 'home':
        return <TelaHome aoSelecionarProduto={(prod: Produto) => setProdutoSelecionado(prod)} isAdmin={estaLogadoComoAdmin} />;
      case 'menu':
        return <TelaMenu isAdmin={estaLogadoComoAdmin} />;
      case 'carrinho': 
        return <TelaCarrinho usuarioLogado={usuarioLogado} />;
      case 'perfil':
        return (
          <TelaPerfil 
            adminAutenticado={estaLogadoComoAdmin}
            setAdminAutenticado={setEstaLogadoComoAdmin}
            usuarioLogado={usuarioLogado}
            setUsuarioLogado={setUsuarioLogado}
            nomeUsuario={nomeUsuario}
            setNomeUsuario={setNomeUsuario}
          />
        );
      default:
        return <TelaHome aoSelecionarProduto={(prod: Produto) => setProdutoSelecionado(prod)} isAdmin={estaLogadoComoAdmin} />;
    }
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <View style={styles.conteudoTela}>{renderizarTela()}</View>
        {!produtoSelecionado && (
          <View style={styles.tabBarFlutuante}>
            <TouchableOpacity onPress={() => setTabAtiva('home')} style={[styles.tabItem, tabAtiva === 'home' && styles.tabItemAtivo]}><Text style={[styles.tabIconText, tabAtiva === 'home' && styles.tabIconTextAtivo]}>🏠</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => setTabAtiva('menu')} style={[styles.tabItem, tabAtiva === 'menu' && styles.tabItemAtivo]}><Text style={[styles.tabIconText, tabAtiva === 'menu' && styles.tabIconTextAtivo]}>☰</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => setTabAtiva('carrinho')} style={[styles.tabItem, tabAtiva === 'carrinho' && styles.tabItemAtivo]}><Text style={[styles.tabIconText, tabAtiva === 'carrinho' && styles.tabIconTextAtivo]}>🛒</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => setTabAtiva('perfil')} style={[styles.tabItem, tabAtiva === 'perfil' && styles.tabItemAtivo]}><Text style={[styles.tabIconText, tabAtiva === 'perfil' && styles.tabIconTextAtivo]}>👤</Text></TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  conteudoTela: { 
    flex: 1 
  },
  tabBarFlutuante: { 
    position: 'absolute', 
    bottom: 25, 
    left: 15, 
    right: 15, 
    backgroundColor: '#f8f9fa', 
    height: 64, 
    borderRadius: 35, 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    alignItems: 'center', 
    elevation: 6, 
    borderWidth: 1, 
    borderColor: '#eee', 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 8, 
    shadowOffset: { width: 0, height: 4 } 
  },
  tabItem: { 
    width: 44, 
    height: 44, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderRadius: 22 
  },
  tabItemAtivo: { 
    backgroundColor: '#1a1d20' 
  },
  tabIconText: { 
    fontSize: 22, 
    color: '#666' 
  },
  tabIconTextAtivo: { 
    color: '#fff' 
  }
});