import { StyleSheet, Text } from 'react-native';



import { ThemedView } from '@/components/themed-view';
import AdicionarProduto from '../../components/adicionar-produto';
import ListaProdutos from '../../components/lista-produtos';

export default function HomeScreen() {
  return (
    <>
      <ThemedView style={styles.header}>
        <Text style={styles.headerTitle}>
          <Text style={styles.logoText}>Smart</Text>
          <Text style={styles.logoMarket}>Market</Text>
          <Text style={styles.cartIcon}> 🛒</Text>
        </Text>
        <Text style={styles.headerSubtitle}>Sua lista de compras inteligente</Text>
      </ThemedView>
      <AdicionarProduto />
      <ListaProdutos />
    </>
  );
}



const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 32,
    paddingBottom: 18,
    backgroundColor: '#2196F3',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 1,
    textAlign: 'center',
  },
  logoText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  logoMarket: {
    color: '#ffeb3b',
    fontWeight: 'bold',
  },
  cartIcon: {
    fontSize: 30,
    color: '#fff',
  },
  headerSubtitle: {
    color: '#e3f2fd',
    fontSize: 16,
    marginTop: 4,
    fontWeight: '500',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
});
