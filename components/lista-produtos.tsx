import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { db } from '../constants/firebase';

interface Produto {
  id: string;
  nomeProduto: string;
  quantidade: number;
  precoUnitario: number;
  dataAdicao?: any;
}

const ListaProdutos: React.FC = () => {
  const [produtos, setProdutos] = useState<Produto[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'produtos'), orderBy('dataAdicao', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista: Produto[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Produto[];
      setProdutos(lista);
    });
    return unsubscribe;
  }, []);

  const renderItem = ({ item }: { item: Produto }) => (
    <View style={styles.item}>
      <View style={styles.itemHeader}>
        <Text style={styles.nome}>{item.nomeProduto}</Text>
        <Text style={styles.itemTotal}>R$ {(item.quantidade * item.precoUnitario).toFixed(2)}</Text>
      </View>
      <View style={styles.itemDetails}>
        <Text style={styles.detailText}>Qtd: <Text style={styles.detailValue}>{item.quantidade}</Text></Text>
        <Text style={styles.detailText}>Preço unitário: <Text style={styles.detailValue}>R$ {item.precoUnitario.toFixed(2)}</Text></Text>
      </View>
    </View>
  );

  const valorTotal = produtos.reduce((acc, item) => acc + item.quantidade * item.precoUnitario, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Produtos cadastrados</Text>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum produto cadastrado.</Text>}
        style={styles.list}
      />
      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Valor total:</Text>
        <Text style={styles.totalValue}>R$ {valorTotal.toFixed(2)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f4f8fb',
    borderRadius: 16,
    margin: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  titulo: {
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 12,
    color: '#2196F3',
    textAlign: 'center',
  },
  list: {
    marginBottom: 8,
  },
  item: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  nome: {
    fontWeight: 'bold',
    fontSize: 17,
    color: '#333',
  },
  itemTotal: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#388e3c',
  },
  itemDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  detailText: {
    color: '#555',
    fontSize: 15,
  },
  detailValue: {
    color: '#222',
    fontWeight: 'bold',
  },
  totalBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#e3f2fd',
    borderRadius: 10,
    padding: 14,
    marginTop: 10,
  },
  totalLabel: {
    fontWeight: 'bold',
    fontSize: 17,
    color: '#1976d2',
  },
  totalValue: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#388e3c',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginVertical: 16,
    fontSize: 15,
  },
});

export default ListaProdutos;
