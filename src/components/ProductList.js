import React, { useMemo, useState } from 'react';
import { SectionList, TextInput, View } from 'react-native';
import { Chip, SegmentedButtons, Text } from 'react-native-paper';
import ProductItem from './ProductItem';

const ProductList = ({ products, onEditProduct, onDeleteProduct, onUpdateStock }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'lowStock', 'outOfStock'
  const [sortBy, setSortBy] = useState('name'); // 'name', 'quantity', 'category'

  // Filtrage et tri des produits
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = 
        filter === 'all' ? true :
        filter === 'lowStock' ? (product.quantity <= product.alertThreshold && product.quantity > 0) :
        filter === 'outOfStock' ? product.quantity === 0 : true;

      return matchesSearch && matchesFilter;
    });

    // Tri des produits
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'quantity':
          return a.quantity - b.quantity;
        case 'category':
          return (a.category || '').localeCompare(b.category || '');
        default:
          return 0;
      }
    });

    return filtered;
  }, [products, searchQuery, filter, sortBy]);

  // Grouper par catégorie pour SectionList
  const productsByCategory = useMemo(() => {
    const categories = {};
    filteredAndSortedProducts.forEach(product => {
      const category = product.category || 'Non catégorisé';
      if (!categories[category]) {
        categories[category] = [];
      }
      categories[category].push(product);
    });

    return Object.keys(categories).map(category => ({
      title: category,
      data: categories[category]
    }));
  }, [filteredAndSortedProducts]);

  const getStockStatus = (product) => {
    if (product.quantity === 0) return 'outOfStock';
    if (product.quantity <= product.alertThreshold) return 'lowStock';
    return 'normal';
  };

  const getStats = () => {
    const totalProducts = products.length;
    const outOfStock = products.filter(p => p.quantity === 0).length;
    const lowStock = products.filter(p => p.quantity > 0 && p.quantity <= p.alertThreshold).length;
    
    return { totalProducts, outOfStock, lowStock };
  };

  const stats = getStats();

  if (products.length === 0) {
    return (
      <View style={{ alignItems: 'center', marginTop: 50, padding: 20 }}>
        <Text variant="titleLarge" style={{ marginBottom: 8, textAlign: 'center' }}>
          📦 Aucun produit en stock
        </Text>
        <Text variant="bodyMedium" style={{ textAlign: 'center', color: '#666' }}>
          Appuyez sur le bouton + pour ajouter votre premier produit
        </Text>
      </View>
    );
  }

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={{ backgroundColor: '#f5f5f5', padding: 8, marginTop: 8 }}>
      <Text variant="titleSmall" style={{ fontWeight: 'bold', color: '#333' }}>
        {title}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      {/* Statistiques rapides */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', padding: 16 }}>
        <View style={{ alignItems: 'center' }}>
          <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{stats.totalProducts}</Text>
          <Text variant="bodySmall">Total</Text>
        </View>
        <View style={{ alignItems: 'center' }}>
          <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#ffa502' }}>
            {stats.lowStock}
          </Text>
          <Text variant="bodySmall">Stock bas</Text>
        </View>
        <View style={{ alignItems: 'center' }}>
          <Text variant="titleMedium" style={{ fontWeight: 'bold', color: '#ff4757' }}>
            {stats.outOfStock}
          </Text>
          <Text variant="bodySmall">Rupture</Text>
        </View>
      </View>

      {/* Barre de recherche */}
      <TextInput
        placeholder="🔍 Rechercher un produit..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={{
          margin: 16,
          padding: 12,
          backgroundColor: 'white',
          borderRadius: 8,
          borderWidth: 1,
          borderColor: '#ddd',
        }}
      />

      {/* Filtres rapides */}
      <View style={{ flexDirection: 'row', paddingHorizontal: 16, marginBottom: 8 }}>
        <Chip
          selected={filter === 'all'}
          onPress={() => setFilter('all')}
          style={{ marginRight: 8 }}
        >
          Tous
        </Chip>
        <Chip
          selected={filter === 'lowStock'}
          onPress={() => setFilter('lowStock')}
          style={{ marginRight: 8 }}
        >
          Stock bas
        </Chip>
        <Chip
          selected={filter === 'outOfStock'}
          onPress={() => setFilter('outOfStock')}
        >
          Rupture
        </Chip>
      </View>

      {/* Options de tri */}
      <SegmentedButtons
        value={sortBy}
        onValueChange={setSortBy}
        buttons={[
          { value: 'name', label: 'Nom' },
          { value: 'quantity', label: 'Quantité' },
          { value: 'category', label: 'Catégorie' },
        ]}
        style={{ margin: 16 }}
      />

      {filteredAndSortedProducts.length === 0 ? (
        <View style={{ alignItems: 'center', marginTop: 50 }}>
          <Text variant="titleMedium">Aucun produit trouvé</Text>
          <Text variant="bodyMedium" style={{ marginTop: 8, textAlign: 'center', color: '#666' }}>
            Essayez de modifier vos critères de recherche ou de filtre
          </Text>
        </View>
      ) : (
        <SectionList
          sections={productsByCategory}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductItem
              product={item}
              stockStatus={getStockStatus(item)}
              onEdit={onEditProduct}
              onDelete={onDeleteProduct}
              onUpdateStock={onUpdateStock}
            />
          )}
          renderSectionHeader={renderSectionHeader}
          stickySectionHeadersEnabled={false}
          contentContainerStyle={{ padding: 8 }}
        />
      )}
    </View>
  );
};

export default ProductList;