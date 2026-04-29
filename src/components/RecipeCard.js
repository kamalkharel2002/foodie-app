import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRecipes } from '../context/RecipeContext';

const { width } = Dimensions.get('window');

export default function RecipeCard({ recipe, onPress, style }) {
  const { toggleFavorite, isFavorite } = useRecipes();
  const fav = isFavorite(recipe.id);

  return (
    <TouchableOpacity style={[styles.card, style]} onPress={onPress} activeOpacity={0.92}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <TouchableOpacity
        style={styles.heartBtn}
        onPress={() => toggleFavorite(recipe.id)}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons
          name={fav ? 'heart' : 'heart-outline'}
          size={22}
          color={fav ? '#FF6B35' : '#FFF'}
        />
      </TouchableOpacity>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{recipe.category}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{recipe.title}</Text>
        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={13} color="#FF6B35" />
            <Text style={styles.metaText}>{recipe.time}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="people-outline" size={13} color="#FF6B35" />
            <Text style={styles.metaText}>{recipe.servings} servings</Text>
          </View>
          {recipe.rating > 0 && (
            <View style={styles.metaItem}>
              <Ionicons name="star" size={13} color="#FFB800" />
              <Text style={styles.metaText}>{recipe.rating}</Text>
            </View>
          )}
        </View>
        <View style={styles.footer}>
          <Text style={styles.author}>by {recipe.author}</Text>
          <View style={[styles.diffBadge, difficulty_color(recipe.difficulty)]}>
            <Text style={styles.diffText}>{recipe.difficulty}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function difficulty_color(d) {
  if (d === 'Easy') return { backgroundColor: '#E8F5E9' };
  if (d === 'Hard') return { backgroundColor: '#FFEBEE' };
  return { backgroundColor: '#FFF8E1' };
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 180,
  },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 20,
    padding: 6,
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  info: {
    padding: 14,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 8,
    lineHeight: 22,
  },
  meta: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  author: {
    fontSize: 12,
    color: '#9E9E9E',
    fontStyle: 'italic',
  },
  diffBadge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  diffText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#555',
  },
});