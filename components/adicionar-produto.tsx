import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { db } from '../constants/firebase';




const AdicionarProduto: React.FC = () => {
  const [nomeProduto, setNomeProduto] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [precoUnitario, setPrecoUnitario] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdicionar = async () => {
    if (!nomeProduto || !quantidade || !precoUnitario) {
      Alert.alert('Erro', 'Preencha todos os campos obrigatórios.');
      return;
    }
    try {
      await addDoc(collection(db, 'produtos'), {
        nomeProduto,
        quantidade: Number(quantidade),
        precoUnitario: Number(precoUnitario),
        dataAdicao: serverTimestamp(),
      });
      Alert.alert('Sucesso', 'Produto adicionado com sucesso!');
      setNomeProduto('');
      setQuantidade('');
      setPrecoUnitario('');

    } catch (error) {
      Alert.alert('Erro', 'Não foi possível adicionar o produto.');
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar novo produto</Text>
      <Text style={styles.label}>Nome do Produto *</Text>
      <TextInput
        style={styles.input}
        value={nomeProduto}
        onChangeText={setNomeProduto}
        placeholder="Ex: Arroz"
        placeholderTextColor="#aaa"
      />
      <Text style={styles.label}>Quantidade *</Text>
      <TextInput
        style={styles.input}
        value={quantidade}
        onChangeText={setQuantidade}
        placeholder="Ex: 2"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
      />
      <Text style={styles.label}>Preço Unitário (R$) *</Text>
      <TextInput
        style={styles.input}
        value={precoUnitario}
        onChangeText={setPrecoUnitario}
        placeholder="Ex: 5.99"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
      />
      <View style={styles.buttonWrapper}>
        <Button
          title={loading ? 'Adicionando...' : 'Adicionar Produto'}
          onPress={handleAdicionar}
          disabled={loading}
          color="#2196F3"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f4f8fb',
    borderRadius: 16,
    margin: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 12,
    textAlign: 'center',
  },
  label: {
    fontWeight: 'bold',
    marginTop: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#b3c6e0',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  buttonWrapper: {
    marginTop: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
});

export default AdicionarProduto;
