import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Alert, TouchableOpacity } from 'react-native';
import AppButton from '../components/AppButton';
import authService from './authService';

interface AuthProps {
  aoLogarSucesso: (email: string, isAdmin: boolean, nome: string) => void;
}

export default function Auth({ aoLogarSucesso }: AuthProps) {
  const [modoLogin, setModoLogin] = useState(true);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  const lidarComAcao = async () => {
    if (!email || !senha || (!modoLogin && !nome)) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos!');
      return;
    }

    if (!authService.validarFormatoEmail(email)) {
      Alert.alert('Erro', 'Por favor, insira um e-mail válido!');
      return;
    }

    setCarregando(true);

    if (modoLogin) {
      const resposta = await authService.verificarLogin(email, senha);
      setCarregando(false);
      
      if (resposta.sucesso) {
        Alert.alert('Sucesso', resposta.mensagem);
        aoLogarSucesso(
          resposta.email || email.trim().toLowerCase(), 
          !!resposta.isAdmin, 
          resposta.nome || 'Cliente'
        );
      } else {
        Alert.alert('Erro de Acesso', resposta.mensagem);
      }
    } else {
      const resposta = await authService.cadastrarUsuario(nome, email, senha);
      setCarregando(false);
      
      if (resposta.sucesso) {
        Alert.alert('Sucesso', resposta.mensagem);
        setNome('');
        setSenha('');
        setModoLogin(true);
      } else {
        Alert.alert('Erro no Cadastro', resposta.mensagem);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>FilFil</Text>
      <Text style={styles.titulo}>{modoLogin ? 'Acesse sua Conta' : 'Crie sua Conta'}</Text>
      <Text style={styles.subtitulo}>
        {modoLogin ? 'Acompanhe seus pedidos e novidades.' : 'Cadastre-se para acumular cupons.'}
      </Text>

      {!modoLogin && (
        <>
          <Text style={styles.label}>Seu Nome</Text>
          <TextInput style={styles.input} placeholder="Ex: Maria Silva" value={nome} onChangeText={setNome} />
        </>
      )}

      <Text style={styles.label}>E-mail</Text>
      <TextInput 
        style={styles.input} 
        placeholder="seu-email@exemplo.com" 
        value={email} 
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        autoCorrect={false}
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput 
        style={styles.input} 
        placeholder="••••••••" 
        value={senha} 
        onChangeText={setSenha}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
      />

      <View style={styles.botoesContainer}>
        <AppButton title={modoLogin ? 'Entrar' : 'Cadastrar'} onPress={lidarComAcao} loading={carregando} />
        <TouchableOpacity style={styles.switchBotao} onPress={() => setModoLogin(!modoLogin)}>
          <Text style={styles.switchTexto}>
            {modoLogin ? 'Não tem conta? Cadastre-se aqui' : 'Já tem uma conta? Entre por aqui'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    padding: 24, 
    justifyContent: 'center' 
  },
  logo: { 
    fontSize: 26, 
    fontWeight: '900', 
    textAlign: 'center', 
    color: '#1a1d20', 
    letterSpacing: 4, 
    marginBottom: 10 
  },
  titulo: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: '#444', 
    textAlign: 'center', 
    marginBottom: 6 
  },
  subtitulo: { 
    fontSize: 13, 
    color: '#777', 
    textAlign: 'center', 
    marginBottom: 40, 
    paddingHorizontal: 20 
  },
  label: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: '#1a1d20', 
    marginBottom: 6 
  },
  input: { 
    backgroundColor: '#f8f9fa', 
    borderWidth: 1, 
    borderColor: '#eaeaea', 
    borderRadius: 8, 
    padding: 12, 
    marginBottom: 20, 
    fontSize: 15, 
    color: '#000' 
  },
  botoesContainer: { 
    marginTop: 10, 
    gap: 15 
  },
  switchBotao: { 
    alignItems: 'center', 
    paddingVertical: 10 
  },
  switchTexto: { 
    color: '#000', 
    fontSize: 14, 
    fontWeight: '600', 
    textDecorationLine: 'underline' 
  },
});