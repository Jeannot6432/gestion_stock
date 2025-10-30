import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2c3e50',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  card: {
    margin: 8,
    padding: 0,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    backgroundColor: 'white',
  },
  lowStock: {
    borderLeftWidth: 4,
    borderLeftColor: '#ffa502',
    backgroundColor: '#fff9e6',
  },
  outOfStock: {
    borderLeftWidth: 4,
    borderLeftColor: '#ff4757',
    backgroundColor: '#ffe6e6',
  },
  stockInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    padding: 4,
  },
  quantityButton: {
    margin: 0,
    backgroundColor: '#e9ecef',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#2c3e50',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyStateText: {
    textAlign: 'center',
    color: '#6c757d',
    marginTop: 8,
  },
  searchBar: {
    margin: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: 'white',
    margin: 8,
    borderRadius: 8,
    elevation: 1,
  },
  statItem: {
    alignItems: 'center',
  },
  filterChips: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  sectionHeader: {
    backgroundColor: '#e9ecef',
    padding: 12,
    marginTop: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#dee2e6',
  },
});