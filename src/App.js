import React, { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { Appbar, FAB, Modal, Provider as PaperProvider, Snackbar } from 'react-native-paper';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import { StorageService } from './services/StorageService';
import { styles } from './styles/styles';

const App = () => {
  const [products, setProducts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Charger les produits au démarrage
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const loadedProducts = await StorageService.loadProducts();
    setProducts(loadedProducts);
  };

  const saveProducts = async (updatedProducts) => {
    const success = await StorageService.saveProducts(updatedProducts);
    if (success) {
      setProducts(updatedProducts);
      showSnackbar('Produits sauvegardés avec succès');
    } else {
      showSnackbar('Erreur lors de la sauvegarde');
    }
  };

  const showSnackbar = (message) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setModalVisible(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setModalVisible(true);
  };

  const handleSaveProduct = async (productData) => {
    let updatedProducts;
    
    if (editingProduct) {
      // Modification
      updatedProducts = products.map(p => 
        p.id === editingProduct.id ? { ...productData, id: editingProduct.id } : p
      );
    } else {
      // Ajout
      const newProduct = {
        ...productData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      updatedProducts = [...products, newProduct];
    }
    
    await saveProducts(updatedProducts);
    setModalVisible(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (productId) => {
    Alert.alert(
      'Confirmer la suppression',
      'Êtes-vous sûr de vouloir supprimer ce produit ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          style: 'destructive',
          onPress: async () => {
            const updatedProducts = products.filter(p => p.id !== productId);
            await saveProducts(updatedProducts);
            showSnackbar('Produit supprimé avec succès');
          }
        },
      ]
    );
  };

  const handleUpdateStock = async (productId, newQuantity) => {
    const updatedProducts = products.map(p =>
      p.id === productId ? { ...p, quantity: newQuantity } : p
    );
    await saveProducts(updatedProducts);
  };

  const handleExportData = async () => {
    const data = await StorageService.exportData();
    if (data) {
      // Ici vous pouvez implémenter le partage de fichier
      // avec react-native-share
      console.log('Données exportées:', data);
      showSnackbar('Données exportées avec succès');
    } else {
      showSnackbar('Erreur lors de l\'export');
    }
  };

  const handleClearStorage = () => {
    Alert.alert(
      'Vider le stock',
      'Cette action supprimera tous les produits. Êtes-vous sûr ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Vider', 
          style: 'destructive',
          onPress: async () => {
            const success = await StorageService.clearStorage();
            if (success) {
              setProducts([]);
              showSnackbar('Stock vidé avec succès');
            } else {
              showSnackbar('Erreur lors de la suppression');
            }
          }
        },
      ]
    );
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Appbar.Header style={styles.header}>
          <Appbar.Content 
            title="Gestion de Stock" 
            titleStyle={{ color: 'white', fontWeight: 'bold' }}
          />
          <Appbar.Action 
            icon="export" 
            color="white" 
            onPress={handleExportData} 
          />
          <Appbar.Action 
            icon="delete-sweep" 
            color="white" 
            onPress={handleClearStorage} 
          />
        </Appbar.Header>

        <ProductList
          products={products}
          onEditProduct={handleEditProduct}
          onDeleteProduct={handleDeleteProduct}
          onUpdateStock={handleUpdateStock}
        />

        <FAB
          icon="plus"
          style={styles.fab}
          onPress={handleAddProduct}
          color="white"
        />

        <Modal
          visible={modalVisible}
          onDismiss={() => {
            setModalVisible(false);
            setEditingProduct(null);
          }}
          contentContainerStyle={{
            backgroundColor: 'white',
            margin: 20,
            borderRadius: 12,
            padding: 0,
          }}
        >
          <ProductForm
            product={editingProduct}
            onSave={handleSaveProduct}
            onCancel={() => {
              setModalVisible(false);
              setEditingProduct(null);
            }}
          />
        </Modal>

        <Snackbar
          visible={snackbarVisible}
          onDismiss={() => setSnackbarVisible(false)}
          duration={3000}
          action={{
            label: 'OK',
            onPress: () => setSnackbarVisible(false),
          }}
        >
          {snackbarMessage}
        </Snackbar>
      </View>
    </PaperProvider>
  );
};

export default App;