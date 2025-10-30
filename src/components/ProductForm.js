import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Modal, Portal, SegmentedButtons, Text, TextInput } from 'react-native-paper';
import { CATEGORIES } from '../utils/constants';

const ProductForm = ({ product, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    description: product?.description || '',
    category: product?.category || '',
    quantity: product?.quantity?.toString() || '0',
    alertThreshold: product?.alertThreshold?.toString() || '5',
    price: product?.price?.toString() || '',
    unit: product?.unit || 'unité',
  });

  const [errors, setErrors] = useState({});
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Le nom est obligatoire';
    }
    
    if (isNaN(formData.quantity) || parseInt(formData.quantity) < 0) {
      newErrors.quantity = 'Quantité invalide';
    }
    
    if (isNaN(formData.alertThreshold) || parseInt(formData.alertThreshold) < 0) {
      newErrors.alertThreshold = 'Seuil d\'alerte invalide';
    }
    
    if (formData.price && (isNaN(formData.price) || parseFloat(formData.price) < 0)) {
      newErrors.price = 'Prix invalide';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const productData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      category: formData.category,
      quantity: parseInt(formData.quantity),
      alertThreshold: parseInt(formData.alertThreshold),
      price: formData.price ? parseFloat(formData.price) : null,
      unit: formData.unit,
    };

    onSave(productData);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Effacer l'erreur quand l'utilisateur corrige
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const units = ['unité', 'kg', 'g', 'L', 'mL', 'm', 'cm', 'paquet', 'boîte'];

  return (
    <View style={{ maxHeight: '80%' }}>
      <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: '#dee2e6' }}>
        <Text variant="titleLarge" style={{ fontWeight: 'bold' }}>
          {product ? 'Modifier le produit' : 'Nouveau produit'}
        </Text>
      </View>

      <ScrollView style={{ padding: 16 }} showsVerticalScrollIndicator={false}>
        {/* Nom du produit */}
        <TextInput
          label="Nom du produit *"
          value={formData.name}
          onChangeText={(value) => handleChange('name', value)}
          error={!!errors.name}
          style={{ marginBottom: 16 }}
          mode="outlined"
        />
        {errors.name && (
          <Text style={{ color: 'red', marginBottom: 16 }}>{errors.name}</Text>
        )}

        {/* Description */}
        <TextInput
          label="Description"
          value={formData.description}
          onChangeText={(value) => handleChange('description', value)}
          multiline
          numberOfLines={3}
          style={{ marginBottom: 16 }}
          mode="outlined"
        />

        {/* Catégorie */}
        <Button
          mode="outlined"
          onPress={() => setCategoryModalVisible(true)}
          style={{ marginBottom: 16 }}
          icon="tag"
        >
          {formData.category || 'Choisir une catégorie'}
        </Button>

        {/* Quantité et Seuil d'alerte */}
        <View style={{ flexDirection: 'row', marginBottom: 16 }}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <TextInput
              label="Quantité *"
              value={formData.quantity}
              onChangeText={(value) => handleChange('quantity', value)}
              error={!!errors.quantity}
              keyboardType="numeric"
              mode="outlined"
            />
          </View>
          <View style={{ flex: 1, marginLeft: 8 }}>
            <TextInput
              label="Seuil d'alerte *"
              value={formData.alertThreshold}
              onChangeText={(value) => handleChange('alertThreshold', value)}
              error={!!errors.alertThreshold}
              keyboardType="numeric"
              mode="outlined"
            />
          </View>
        </View>

        {/* Prix */}
        <TextInput
          label="Prix (€)"
          value={formData.price}
          onChangeText={(value) => handleChange('price', value)}
          error={!!errors.price}
          keyboardType="decimal-pad"
          style={{ marginBottom: 16 }}
          mode="outlined"
          left={<TextInput.Affix text="€" />}
        />
        {errors.price && (
          <Text style={{ color: 'red', marginBottom: 16 }}>{errors.price}</Text>
        )}

        {/* Unité */}
        <Text variant="bodyMedium" style={{ marginBottom: 8, fontWeight: '500' }}>
          Unité de mesure:
        </Text>
        <SegmentedButtons
          value={formData.unit}
          onValueChange={(value) => handleChange('unit', value)}
          buttons={units.map(unit => ({
            value: unit,
            label: unit,
          }))}
          style={{ marginBottom: 24 }}
        />

        {/* Boutons d'action */}
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
          <Button
            mode="outlined"
            onPress={onCancel}
            style={{ marginRight: 8 }}
          >
            Annuler
          </Button>
          <Button
            mode="contained"
            onPress={handleSave}
            icon={product ? 'check' : 'plus'}
          >
            {product ? 'Modifier' : 'Ajouter'}
          </Button>
        </View>
      </ScrollView>

      {/* Modal de sélection de catégorie */}
      <Portal>
        <Modal
          visible={categoryModalVisible}
          onDismiss={() => setCategoryModalVisible(false)}
          contentContainerStyle={{
            backgroundColor: 'white',
            margin: 20,
            borderRadius: 12,
            padding: 0,
          }}
        >
          <View style={{ maxHeight: 400 }}>
            <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: '#dee2e6' }}>
              <Text variant="titleMedium">Choisir une catégorie</Text>
            </View>
            <ScrollView>
              {CATEGORIES.map((category) => (
                <Button
                  key={category}
                  mode={formData.category === category ? 'contained' : 'text'}
                  onPress={() => {
                    handleChange('category', category);
                    setCategoryModalVisible(false);
                  }}
                  style={{ margin: 4 }}
                >
                  {category}
                </Button>
              ))}
              <Button
                mode="outlined"
                onPress={() => {
                  handleChange('category', '');
                  setCategoryModalVisible(false);
                }}
                style={{ margin: 4 }}
                icon="close"
              >
                Aucune catégorie
              </Button>
            </ScrollView>
          </View>
        </Modal>
      </Portal>
    </View>
  );
};

export default ProductForm;