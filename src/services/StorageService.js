import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../utils/constants';

export const StorageService = {
  // Sauvegarder les produits avec backup
  async saveProducts(products) {
    try {
      // Créer un backup avant sauvegarde
      const currentProducts = await this.loadProducts();
      await AsyncStorage.setItem(
        `${STORAGE_KEYS.PRODUCTS}_backup_${Date.now()}`, 
        JSON.stringify(currentProducts)
      );
      
      // Nettoyer les vieux backups (garder seulement les 5 derniers)
      await this.cleanOldBackups();
      
      await AsyncStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
      return true;
    } catch (error) {
      console.error('Erreur sauvegarde produits:', error);
      return false;
    }
  },

  // Charger les produits avec cache
  async loadProducts() {
    try {
      const products = await AsyncStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return products ? JSON.parse(products) : [];
    } catch (error) {
      console.error('Erreur chargement produits:', error);
      // Essayer de charger le dernier backup en cas d'erreur
      return await this.loadLastBackup();
    }
  },

  // Charger le dernier backup
  async loadLastBackup() {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const backupKeys = keys.filter(key => key.startsWith(`${STORAGE_KEYS.PRODUCTS}_backup_`));
      
      if (backupKeys.length > 0) {
        // Prendre le backup le plus récent
        const lastBackupKey = backupKeys.sort().pop();
        const backup = await AsyncStorage.getItem(lastBackupKey);
        return backup ? JSON.parse(backup) : [];
      }
      return [];
    } catch (error) {
      console.error('Erreur chargement backup:', error);
      return [];
    }
  },

  // Nettoyer les vieux backups
  async cleanOldBackups() {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const backupKeys = keys.filter(key => key.startsWith(`${STORAGE_KEYS.PRODUCTS}_backup_`));
      
      if (backupKeys.length > 5) {
        // Garder seulement les 5 derniers backups
        const keysToDelete = backupKeys.sort().slice(0, backupKeys.length - 5);
        await AsyncStorage.multiRemove(keysToDelete);
      }
    } catch (error) {
      console.error('Erreur nettoyage backups:', error);
    }
  },

  // Exporter les données avec format amélioré
  async exportData() {
    try {
      const products = await this.loadProducts();
      const exportData = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        totalProducts: products.length,
        products: products
      };
      return JSON.stringify(exportData, null, 2);
    } catch (error) {
      console.error('Erreur export données:', error);
      return null;
    }
  },

  // Importer les données avec validation
  async importData(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      
      // Support des anciens formats et nouveaux formats
      const productsToImport = Array.isArray(data) ? data : data.products;
      
      if (!Array.isArray(productsToImport)) {
        throw new Error('Format de données invalide');
      }

      // Valider la structure des produits
      const validProducts = productsToImport.filter(product => 
        product && 
        typeof product.name === 'string' && 
        typeof product.quantity === 'number'
      );

      await this.saveProducts(validProducts);
      return { success: true, imported: validProducts.length, total: productsToImport.length };
    } catch (error) {
      console.error('Erreur import données:', error);
      return { success: false, error: error.message };
    }
  },

  // Vider le stock avec confirmation
  async clearStorage() {
    try {
      // Sauvegarder avant suppression
      const currentProducts = await this.loadProducts();
      await AsyncStorage.setItem(
        `${STORAGE_KEYS.PRODUCTS}_backup_clear_${Date.now()}`, 
        JSON.stringify(currentProducts)
      );
      
      await AsyncStorage.removeItem(STORAGE_KEYS.PRODUCTS);
      return true;
    } catch (error) {
      console.error('Erreur suppression données:', error);
      return false;
    }
  },

  // Récupérer les statistiques de stockage
  async getStorageStats() {
    try {
      const products = await this.loadProducts();
      const keys = await AsyncStorage.getAllKeys();
      const backupKeys = keys.filter(key => key.startsWith(`${STORAGE_KEYS.PRODUCTS}_backup_`));
      
      return {
        totalProducts: products.length,
        totalBackups: backupKeys.length,
        lastBackup: backupKeys.length > 0 ? backupKeys.sort().pop() : null
      };
    } catch (error) {
      console.error('Erreur stats stockage:', error);
      return null;
    }
  }
};