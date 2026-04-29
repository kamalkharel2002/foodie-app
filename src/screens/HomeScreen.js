import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRecipes } from '../context/RecipeContext';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';

const CATEGORIES = ['All', 'Italian', 'Breakfast', 'Indian', 'American'];

export default function HomeScreen({ navigation }) {
  const { recipes } = useRecipes();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      const matchSearch =
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.category.toLowerCase().includes(search.toLowerCase());
      const matchCat = activeCategory === 'All' || r.category === activeCategory;
      return matchSearch && matchCat;
    });
  }, [recipes, search, activeCategory]);

  const featured = recipes.slice(0, 3);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9F5" />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            style={{ marginHorizontal: 20 }}
            onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
          />
        )}
        ListHeaderComponent={
          <View>
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>Hello, Foodie! 👋</Text>
                <Text style={styles.subtitle}>What would you like to cook?</Text>
              </View>
            </View>

            {/* Search */}
            <SearchBar value={search} onChangeText={setSearch} />

            {/* Featured */}
            {!search && (
              <>
                <Text style={styles.sectionTitle}>🔥 Trending Now</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.featuredList}
                >
                  {featured.map((item) => (
                    <RecipeCard
                      key={item.id}
                      recipe={item}
                      style={styles.featuredCard}
                      onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
                    />
                  ))}
                </ScrollView>
              </>
            )}

            {/* Category filter */}
            <Text style={styles.sectionTitle}>📂 Categories</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.catList}
            >
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.catChip, activeCategory === cat && styles.catChipActive]}
                  onPress={() => setActiveCategory(cat)}
                >
                  <Text style={[styles.catText, activeCategory === cat && styles.catTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.sectionTitle}>
              {filtered.length} Recipe{filtered.length !== 1 ? 's' : ''}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🍽️</Text>
            <Text style={styles.emptyText}>No recipes found</Text>
            <Text style={styles.emptySubtext}>Try a different search or category</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  greeting: { fontSize: 26, fontWeight: '800', color: '#1A1A2E' },
  subtitle: { fontSize: 14, color: '#9E9E9E', marginTop: 2 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    marginHorizontal: 20,
    marginBottom: 12,
    marginTop: 4,
  },
  featuredList: { paddingHorizontal: 20, paddingBottom: 8, gap: 0 },
  featuredCard: { width: 240, marginRight: 14 },
  catList: { paddingHorizontal: 20, paddingBottom: 16, gap: 8, flexDirection: 'row' },
  catChip: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    marginRight: 8,
  },
  catChipActive: { backgroundColor: '#FF6B35' },
  catText: { fontSize: 13, fontWeight: '600', color: '#666' },
  catTextActive: { color: '#FFF' },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 6 },
  emptySubtext: { fontSize: 14, color: '#9E9E9E' },
});