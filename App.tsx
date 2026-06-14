import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, StatusBar, Image } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { inicializarBanco } from './database/BaseDados';
import { Produto } from './services/productService'; 
import { ThemeProvider, useTheme } from './context/ThemeContext';
import HomeIcon from './assets/home.png';
import MenuIcon from './assets/menu.png';
import CarrinhoIcon from './assets/carrinho.png';
import PerfilIcon from './assets/utilizador.png';
import TelaHome from './screens/TelaHome';
import TelaMenu from './screens/TelaMenu'; 
import TelaCarrinho from './screens/TelaCarrinho'; 
import TelaPerfil from './screens/TelaPerfil'; 
import TelaDetalheProduto from './screens/TelaDetalheProduto';

function MainApp() {
  const { colors, theme } = useTheme();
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
        return (
          <TelaMenu 
            isAdmin={estaLogadoComoAdmin} 
            usuarioLogado={usuarioLogado} 
            aoSelecionarProduto={(prod: Produto) => setProdutoSelecionado(prod)} 
          />
        );

      case 'carrinho': 
        return <TelaCarrinho usuarioLogado={usuarioLogado} />;
      
      case 'perfil': 
        return (
          <TelaPerfil 
            adminAutenticado={estaLogadoComoAdmin} setAdminAutenticado={setEstaLogadoComoAdmin}
            usuarioLogado={usuarioLogado} setUsuarioLogado={setUsuarioLogado}
            nomeUsuario={nomeUsuario} setNomeUsuario={setNomeUsuario}
          />
        );
      default: 
        return <TelaHome aoSelecionarProduto={(prod: Produto) => setProdutoSelecionado(prod)} isAdmin={estaLogadoComoAdmin} />;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === 'light' ? 'dark-content' : 'light-content'} />
      
      <View style={styles.conteudoTela}>{renderizarTela()}</View>

      {!produtoSelecionado && (
        <View style={[styles.tabBarFlutuante, { backgroundColor: colors.tabBar, borderColor: colors.tabBar }]}>
          
          <TouchableOpacity onPress={() => setTabAtiva('home')} style={styles.tabItem}>
            <Image source={HomeIcon} style={{ width: 24, height: 24, tintColor: colors.text }} />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => setTabAtiva('menu')} style={styles.tabItem}>
            <Image source={MenuIcon} style={{ width: 24, height: 24, tintColor: colors.text }} />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => setTabAtiva('carrinho')} style={styles.tabItem}>
            <Image source={CarrinhoIcon} style={{ width: 24, height: 24, tintColor: colors.text }} />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => setTabAtiva('perfil')} style={styles.tabItem}>
            <Image source={PerfilIcon} style={{ width: 24, height: 24, tintColor: colors.text }} />
          </TouchableOpacity>

        </View>
      )}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <MainApp />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  conteudoTela: { 
    flex: 1 
  },
  tabBarFlutuante: { 
    position: 'absolute', 
    bottom: 25, 
    left: 15, 
    right: 15, 
    height: 64, 
    borderRadius: 35, 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    alignItems: 'center', 
    elevation: 6, 
    borderWidth: 1 
  },
  tabItem: {
     width: 44, 
     height: 44, 
     justifyContent: 'center', 
     alignItems: 'center', 
     borderRadius: 22 }
});