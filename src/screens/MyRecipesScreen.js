import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRecipes } from '../context/RecipeContext';
import RecipeCard from '../components/RecipeCard';

export default function MyRecipesScreen({ navigation }) {
  const { userRecipes } = useRecipes();

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={userRecipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            style={{ marginHorizontal: 20 }}
            onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
          />
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>📖 My Recipes</Text>
              <Text style={styles.subtitle}>{userRecipes.length} recipe{userRecipes.length !== 1 ? 's' : ''} created</Text>
            </View>
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => navigation.navigate('AddRecipe')}
            >
              <Ionicons name="add" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>👨‍🍳</Text>
            <Text style={styles.emptyText}>No recipes yet</Text>
            <Text style={styles.emptySubtext}>Tap + to add your first recipe</Text>
            <TouchableOpacity
              style={styles.createBtn}
              onPress={() => navigation.navigate('AddRecipe')}
            >
              <Text style={styles.createBtnText}>Create Recipe</Text>
            </TouchableOpacity>
          </View>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFF9F5' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 16,
  },
  title: { fontSize: 28, fontWeight: '800', color: '#1A1A2E' },
  subtitle: { fontSize: 14, color: '#9E9E9E', marginTop: 4 },
  addBtn: {
    backgroundColor: '#FF6B35', width: 48, height: 48,
    borderRadius: 24, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#FF6B35', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, shadowRadius: 8, elevation: 6,
  },
  empty: { alignItems: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 52, marginBottom: 12 },
  emptyText: { fontSize: 20, fontWeight: '700', color: '#333', marginBottom: 8 },
  emptySubtext: { fontSize: 14, color: '#9E9E9E', marginBottom: 24 },
  createBtn: {
    backgroundColor: '#FF6B35', paddingHorizontal: 32,
    paddingVertical: 14, borderRadius: 16,
  },
  createBtnText: { color: '#FFF', fontWeight: '700', fontSize: 16 },
});