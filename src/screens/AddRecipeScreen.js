import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRecipes } from '../context/RecipeContext';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const CATEGORIES = ['Italian', 'Breakfast', 'Indian', 'American', 'Asian', 'Mexican', 'Other'];

export default function AddRecipeScreen({ navigation }) {
  const { addRecipe } = useRecipes();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [time, setTime] = useState('');
  const [servings, setServings] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [category, setCategory] = useState('Other');
  const [ingredients, setIngredients] = useState(['']);
  const [steps, setSteps] = useState(['']);

  const addIngredient = () => setIngredients([...ingredients, '']);
  const updateIngredient = (text, i) => {
    const arr = [...ingredients];
    arr[i] = text;
    setIngredients(arr);
  };
  const removeIngredient = (i) => setIngredients(ingredients.filter((_, idx) => idx !== i));

  const addStep = () => setSteps([...steps, '']);
  const updateStep = (text, i) => {
    const arr = [...steps];
    arr[i] = text;
    setSteps(arr);
  };
  const removeStep = (i) => setSteps(steps.filter((_, idx) => idx !== i));

  const handleSave = () => {
    if (!title.trim()) return Alert.alert('Error', 'Please enter a recipe title.');
    if (!description.trim()) return Alert.alert('Error', 'Please add a description.');
    if (!time.trim()) return Alert.alert('Error', 'Please enter cooking time.');
    const cleanIngredients = ingredients.filter((i) => i.trim());
    const cleanSteps = steps.filter((s) => s.trim());
    if (cleanIngredients.length === 0) return Alert.alert('Error', 'Add at least one ingredient.');
    if (cleanSteps.length === 0) return Alert.alert('Error', 'Add at least one step.');

    addRecipe({
      title: title.trim(),
      description: description.trim(),
      time: time.trim(),
      servings: parseInt(servings) || 2,
      difficulty,
      category,
      ingredients: cleanIngredients,
      steps: cleanSteps,
    });

    Alert.alert('Success! 🎉', 'Your recipe has been added.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={22} color="#1A1A2E" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>New Recipe</Text>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            {/* Basic Info */}
            <Label text="Recipe Title *" />
            <Input value={title} onChangeText={setTitle} placeholder="e.g. Grandma's Pasta" />

            <Label text="Description *" />
            <Input
              value={description} onChangeText={setDescription}
              placeholder="A short description of your recipe..."
              multiline numberOfLines={3} style={{ height: 80, textAlignVertical: 'top' }}
            />

            {/* Row */}
            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Label text="Cook Time *" />
                <Input value={time} onChangeText={setTime} placeholder="e.g. 30 min" />
              </View>
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Label text="Servings" />
                <Input value={servings} onChangeText={setServings} placeholder="e.g. 4" keyboardType="numeric" />
              </View>
            </View>

            {/* Difficulty */}
            <Label text="Difficulty" />
            <View style={styles.chipRow}>
              {DIFFICULTIES.map((d) => (
                <TouchableOpacity
                  key={d}
                  style={[styles.chip, difficulty === d && styles.chipActive]}
                  onPress={() => setDifficulty(d)}
                >
                  <Text style={[styles.chipText, difficulty === d && styles.chipTextActive]}>{d}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Category */}
            <Label text="Category" />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
              <View style={styles.chipRow}>
                {CATEGORIES.map((c) => (
                  <TouchableOpacity
                    key={c}
                    style={[styles.chip, category === c && styles.chipActive]}
                    onPress={() => setCategory(c)}
                  >
                    <Text style={[styles.chipText, category === c && styles.chipTextActive]}>{c}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            {/* Ingredients */}
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Ingredients *</Text>
              <TouchableOpacity style={styles.addRowBtn} onPress={addIngredient}>
                <Ionicons name="add-circle" size={26} color="#FF6B35" />
              </TouchableOpacity>
            </View>
            {ingredients.map((ing, i) => (
              <View key={i} style={styles.listRow}>
                <View style={styles.dot} />
                <TextInput
                  style={styles.listInput}
                  value={ing}
                  onChangeText={(t) => updateIngredient(t, i)}
                  placeholder={`Ingredient ${i + 1}`}
                  placeholderTextColor="#BDBDBD"
                />
                {ingredients.length > 1 && (
                  <TouchableOpacity onPress={() => removeIngredient(i)}>
                    <Ionicons name="remove-circle-outline" size={22} color="#FF3B30" />
                  </TouchableOpacity>
                )}
              </View>
            ))}

            {/* Steps */}
            <View style={[styles.sectionRow, { marginTop: 20 }]}>
              <Text style={styles.sectionTitle}>Instructions *</Text>
              <TouchableOpacity style={styles.addRowBtn} onPress={addStep}>
                <Ionicons name="add-circle" size={26} color="#FF6B35" />
              </TouchableOpacity>
            </View>
            {steps.map((step, i) => (
              <View key={i} style={styles.stepRow}>
                <View style={styles.stepNum}>
                  <Text style={styles.stepNumText}>{i + 1}</Text>
                </View>
                <TextInput
                  style={[styles.listInput, { height: 60, textAlignVertical: 'top' }]}
                  value={step}
                  onChangeText={(t) => updateStep(t, i)}
                  placeholder={`Step ${i + 1}...`}
                  placeholderTextColor="#BDBDBD"
                  multiline
                />
                {steps.length > 1 && (
                  <TouchableOpacity onPress={() => removeStep(i)}>
                    <Ionicons name="remove-circle-outline" size={22} color="#FF3B30" />
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Label({ text }) {
  return <Text style={styles.label}>{text}</Text>;
}

function Input({ style, ...props }) {
  return <TextInput style={[styles.input, style]} placeholderTextColor="#BDBDBD" {...props} />;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFF9F5' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#1A1A2E' },
  saveBtn: {
    backgroundColor: '#FF6B35', paddingHorizontal: 20,
    paddingVertical: 9, borderRadius: 12,
  },
  saveBtnText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
  form: { paddingHorizontal: 20, paddingTop: 8 },
  label: { fontSize: 13, fontWeight: '700', color: '#555', marginBottom: 8, letterSpacing: 0.4 },
  input: {
    backgroundColor: '#FFF', borderRadius: 14, paddingHorizontal: 16,
    paddingVertical: 13, fontSize: 15, color: '#1A1A2E', marginBottom: 18,
    borderWidth: 1.5, borderColor: '#F0F0F0',
  },
  row: { flexDirection: 'row' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  chip: {
    paddingHorizontal: 18, paddingVertical: 9, borderRadius: 20,
    backgroundColor: '#F0F0F0', borderWidth: 1.5, borderColor: 'transparent',
  },
  chipActive: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  chipText: { fontSize: 13, fontWeight: '600', color: '#666' },
  chipTextActive: { color: '#FFF' },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: '#1A1A2E' },
  addRowBtn: { padding: 4 },
  listRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    marginBottom: 10, backgroundColor: '#FFF',
    borderRadius: 12, padding: 12, borderWidth: 1.5, borderColor: '#F0F0F0',
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF6B35' },
  listInput: { flex: 1, fontSize: 14, color: '#1A1A2E' },
  stepRow: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    marginBottom: 10, backgroundColor: '#FFF',
    borderRadius: 12, padding: 12, borderWidth: 1.5, borderColor: '#F0F0F0',
  },
  stepNum: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: '#FF6B35', alignItems: 'center', justifyContent: 'center',
  },
  stepNumText: { color: '#FFF', fontWeight: '800', fontSize: 13 },
});