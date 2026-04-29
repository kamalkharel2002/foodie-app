import React, { useRef } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRecipes } from '../context/RecipeContext';

const { width } = Dimensions.get('window');

export default function RecipeDetailScreen({ route, navigation }) {
  const { recipe } = route.params;
  const { toggleFavorite, isFavorite, deleteRecipe } = useRecipes();
  const fav = isFavorite(recipe.id);

  const handleDelete = () => {
    Alert.alert('Delete Recipe', 'Are you sure you want to delete this recipe?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteRecipe(recipe.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: recipe.image }} style={styles.image} />
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.heartBtn} onPress={() => toggleFavorite(recipe.id)}>
            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={24} color={fav ? '#FF6B35' : '#FFF'} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Title & category */}
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>{recipe.category}</Text>
              </View>
              <Text style={styles.title}>{recipe.title}</Text>
            </View>
            {recipe.isUserRecipe && (
              <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
                <Ionicons name="trash-outline" size={22} color="#FF3B30" />
              </TouchableOpacity>
            )}
          </View>

          {/* Author & Rating */}
          <View style={styles.authorRow}>
            <Text style={styles.author}>By {recipe.author}</Text>
            {recipe.rating > 0 && (
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={16} color="#FFB800" />
                <Text style={styles.rating}>{recipe.rating}</Text>
              </View>
            )}
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <StatBox icon="time-outline" label="Time" value={recipe.time} />
            <StatBox icon="people-outline" label="Servings" value={`${recipe.servings}`} />
            <StatBox icon="bar-chart-outline" label="Difficulty" value={recipe.difficulty} />
          </View>

          {/* Description */}
          <Text style={styles.sectionHeader}>About</Text>
          <Text style={styles.description}>{recipe.description}</Text>

          {/* Ingredients */}
          <Text style={styles.sectionHeader}>Ingredients</Text>
          <View style={styles.ingredientsList}>
            {recipe.ingredients.map((ing, i) => (
              <View key={i} style={styles.ingredientRow}>
                <View style={styles.dot} />
                <Text style={styles.ingredientText}>{ing}</Text>
              </View>
            ))}
          </View>

          {/* Steps */}
          <Text style={styles.sectionHeader}>Instructions</Text>
          {recipe.steps.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{i + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatBox({ icon, label, value }) {
  return (
    <View style={styles.statBox}>
      <Ionicons name={icon} size={22} color="#FF6B35" />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFF9F5' },
  imageContainer: { position: 'relative' },
  image: { width, height: 280 },
  backBtn: {
    position: 'absolute', top: 16, left: 16,
    backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 20, padding: 8,
  },
  heartBtn: {
    position: 'absolute', top: 16, right: 16,
    backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 20, padding: 8,
  },
  content: { padding: 20 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  categoryBadge: {
    backgroundColor: '#FFE8DF', borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 8,
  },
  categoryText: { color: '#FF6B35', fontSize: 12, fontWeight: '700' },
  title: { fontSize: 26, fontWeight: '800', color: '#1A1A2E', lineHeight: 32 },
  deleteBtn: { padding: 8, marginLeft: 8 },
  authorRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  author: { fontSize: 14, color: '#9E9E9E', fontStyle: 'italic' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rating: { fontSize: 15, fontWeight: '700', color: '#1A1A2E' },
  statsRow: {
    flexDirection: 'row', backgroundColor: '#FFF',
    borderRadius: 16, padding: 16, marginBottom: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  statBox: { flex: 1, alignItems: 'center', gap: 4 },
  statValue: { fontSize: 15, fontWeight: '700', color: '#1A1A2E' },
  statLabel: { fontSize: 11, color: '#9E9E9E', fontWeight: '500' },
  sectionHeader: { fontSize: 19, fontWeight: '800', color: '#1A1A2E', marginBottom: 12, marginTop: 8 },
  description: { fontSize: 14, color: '#555', lineHeight: 22, marginBottom: 24 },
  ingredientsList: { gap: 10, marginBottom: 24 },
  ingredientRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF6B35' },
  ingredientText: { fontSize: 14, color: '#333', fontWeight: '500' },
  stepRow: { flexDirection: 'row', gap: 14, marginBottom: 18, alignItems: 'flex-start' },
  stepNumber: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#FF6B35', alignItems: 'center', justifyContent: 'center',
  },
  stepNumberText: { color: '#FFF', fontWeight: '800', fontSize: 14 },
  stepText: { flex: 1, fontSize: 14, color: '#444', lineHeight: 22 },
});