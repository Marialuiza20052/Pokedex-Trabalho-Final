import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function HomeScreen() {

  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const pokemons = [
    { id: 1, name: 'pikachu', type: 'elétrico', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png' },
    { id: 2, name: 'charmander', type: 'fogo', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png' },
    { id: 3, name: 'bulbasaur', type: 'planta', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png' },
    { id: 4, name: 'squirtle', type: 'água', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png' },
    { id: 5, name: 'caterpie', type: 'inseto', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10.png' },
    { id: 6, name: 'pidgey', type: 'normal/voador', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/16.png' },
    { id: 7, name: 'rattata', type: 'normal', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/19.png' },
    { id: 8, name: 'ekans', type: 'veneno', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/23.png' },
    { id: 9, name: 'mew', type: 'psíquico', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/151.png' },
    { id: 10, name: 'meowth', type: 'normal', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/52.png' },
    { id: 11, name: 'psyduck', type: 'água', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/54.png' },
    { id: 12, name: 'jigglypuff', type: 'fada', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/39.png' },
    { id: 13, name: 'geodude', type: 'pedra', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/74.png' },
    { id: 14, name: 'magikarp', type: 'água', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/129.png' },
    { id: 15, name: 'eevee', type: 'normal', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png' },

    // ➕ MAIS 10 POKÉMONS
    { id: 16, name: 'snorlax', type: 'normal', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png' },
    { id: 17, name: 'dragonite', type: 'dragão', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/149.png' },
    { id: 18, name: 'gengar', type: 'fantasma', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png' },
    { id: 19, name: 'machop', type: 'luta', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/66.png' },
    { id: 20, name: 'abra', type: 'psíquico', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/63.png' },
    { id: 21, name: 'onix', type: 'pedra', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/95.png' },
    { id: 22, name: 'zubat', type: 'veneno/voador', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/41.png' },
    { id: 23, name: 'lapras', type: 'água', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/131.png' },
    { id: 24, name: 'ditto', type: 'normal', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/132.png' },
    { id: 25, name: 'articuno', type: 'gelo/voador', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/144.png' },
  ];

  const filtered = pokemons.filter(p => {
    const text = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(text) ||
      p.id.toString().includes(text)
    );
  });

  const getSize = (id) => {
    if (id <= 8) return 'Pequeno';
    if (id <= 16) return 'Médio';
    return 'Grande';
  };

  // 📌 FICHA DO POKÉMON (CINZA)
  if (selected) {
    return (
      <View style={styles.detailContainer}>

        <Image source={{ uri: selected.img }} style={styles.detailImage} />

        <Text style={styles.detailName}>
          {selected.name.toUpperCase()}
        </Text>

        <View style={styles.grayCard}>

          <Text style={styles.infoText}>Nome: {selected.name.toUpperCase()}</Text>
          <Text style={styles.infoText}>ID: {selected.id}</Text>
          <Text style={styles.infoText}>Tipo: {selected.type}</Text>
          <Text style={styles.infoText}>Tamanho: {getSize(selected.id)}</Text>

        </View>

        <Pressable onPress={() => setSelected(null)} style={styles.backButton}>
          <Text style={styles.backText}>Voltar</Text>
        </Pressable>

      </View>
    );
  }

  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Buscar Pokémon..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={(text) => {
          const clean = text.replace(/[^a-zA-Z0-9]/g, '');
          setSearch(clean);
        }}
        style={styles.input}
      />

      <ScrollView>

        {filtered.map(pokemon => (
          <Pressable
            key={pokemon.id}
            onPress={() => setSelected(pokemon)}
            style={styles.card}
          >

            <Image source={{ uri: pokemon.img }} style={styles.image} />

            <Text style={styles.name}>
              {pokemon.name.toUpperCase()}
            </Text>

          </Pressable>
        ))}

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: '#f5f5f5',
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 12,
  },

  image: {
    width: 60,
    height: 60,
    marginRight: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  detailContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  detailImage: {
    width: 150,
    height: 150,
  },

  detailName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 15,
  },

  grayCard: {
    marginTop: 20,
    backgroundColor: '#d3d3d3',
    padding: 15,
    borderRadius: 12,
    width: '80%',
  },

  infoText: {
    fontSize: 18,
    marginBottom: 5,
  },

  backButton: {
    marginTop: 20,
    backgroundColor: '#1E90FF',
    padding: 10,
    borderRadius: 10,
  },

  backText: {
    color: '#fff',
  },
});