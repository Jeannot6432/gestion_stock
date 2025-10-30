import React from 'react';
import { Animated, View } from 'react-native';
import { Card, Divider, IconButton, Menu, Text } from 'react-native-paper';
import { styles } from '../styles/styles';

const ProductItem = ({ product, stockStatus, onEdit, onDelete, onUpdateStock }) => {
  const [menuVisible, setMenuVisible] = React.useState(false);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const getStockColor = () => {
    switch (stockStatus) {
      case 'outOfStock':
        return '#ff4757';
      case 'lowStock':
        return '#ffa502';
      default:
        return '#2ed573';
    }
  };

  const getStockText = () => {
    switch (stockStatus) {
      case 'outOfStock':
        return 'Rupture de stock';
      case 'lowStock':
        return 'Stock bas';
      default:
        return 'En stock';
    }
  };

  const handleIncrement = () => {
    onUpdateStock(product.id, product.quantity + 1);
  };

  const handleDecrement = () => {
    if (product.quantity > 0) {
      onUpdateStock(product.id, product.quantity - 1);
    }
  };

  const handleLongPress = () => {
    // Vibration feedback (à implémenter avec react-native-vibration)
    console.log('Long press on product');
  };

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <Card
        style={[
          styles.card,
          stockStatus === 'lowStock' && styles.lowStock,
          stockStatus === 'outOfStock' && styles.outOfStock,
        ]}
        onLongPress={handleLongPress}
      >
        <Card.Content>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>
                {product.name}
              </Text>
              {product.description ? (
                <Text 
                  variant="bodyMedium" 
                  style={{ marginTop: 4, color: '#666' }}
                  numberOfLines={2}
                >
                  {product.description}
                </Text>
              ) : null}
              {product.category ? (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                  <IconButton icon="tag" size={16} />
                  <Text variant="bodySmall" style={{ color: '#666' }}>
                    {product.category}
                  </Text>
                </View>
              ) : null}
            </View>

            <Menu
              visible={menuVisible}
              onDismiss={() => setMenuVisible(false)}
              anchor={
                <IconButton
                  icon="dots-vertical"
                  onPress={() => setMenuVisible(true)}
                />
              }
            >
              <Menu.Item
                onPress={() => {
                  setMenuVisible(false);
                  onEdit(product);
                }}
                title="Modifier"
                leadingIcon="pencil"
              />
              <Menu.Item
                onPress={() => {
                  setMenuVisible(false);
                  onDelete(product.id);
                }}
                title="Supprimer"
                leadingIcon="delete"
              />
              <Menu.Item
                onPress={() => {
                  setMenuVisible(false);
                  // Option de duplication
                  onEdit({ ...product, id: null, name: `${product.name} (copie)` });
                }}
                title="Dupliquer"
                leadingIcon="content-copy"
              />
            </Menu>
          </View>

          <Divider style={{ marginVertical: 8 }} />

          <View style={styles.stockInfo}>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                <View 
                  style={{ 
                    width: 8, 
                    height: 8, 
                    borderRadius: 4, 
                    backgroundColor: getStockColor(),
                    marginRight: 8 
                  }} 
                />
                <Text variant="bodyMedium" style={{ color: getStockColor(), fontWeight: '500' }}>
                  {getStockText()}
                </Text>
              </View>
              
              <Text variant="headlineSmall" style={{ fontWeight: 'bold', marginBottom: 4 }}>
                {product.quantity} {product.unit}
              </Text>
              
              {product.price && (
                <Text variant="bodyMedium" style={{ marginBottom: 2 }}>
                  💰 {product.price}€ / {product.unit}
                </Text>
              )}
              
              {product.alertThreshold > 0 && (
                <Text variant="bodySmall" style={{ color: '#666' }}>
                  📊 Seuil d'alerte: {product.alertThreshold} {product.unit}
                </Text>
              )}
            </View>

            <View style={styles.quantityContainer}>
              <IconButton
                icon="minus"
                size={20}
                onPress={handleDecrement}
                disabled={product.quantity === 0}
                style={styles.quantityButton}
                mode="contained"
              />
              <IconButton
                icon="plus"
                size={20}
                onPress={handleIncrement}
                style={styles.quantityButton}
                mode="contained"
              />
            </View>
          </View>

          {/* Barre de progression visuelle */}
          {product.alertThreshold > 0 && (
            <View style={{ marginTop: 8 }}>
              <View style={{ 
                height: 4, 
                backgroundColor: '#e0e0e0', 
                borderRadius: 2,
                overflow: 'hidden'
              }}>
                <View style={{
                  height: '100%',
                  backgroundColor: getStockColor(),
                  width: `${Math.min((product.quantity / (product.alertThreshold * 2)) * 100, 100)}%`,
                  borderRadius: 2
                }} />
              </View>
            </View>
          )}
        </Card.Content>
      </Card>
    </Animated.View>
  );
};

export default ProductItem;