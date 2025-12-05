import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Button,
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
};

export default function App() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [characters, setCharacters] = useState<Character[]>([]);

  const search = async () => {
    if (!query.trim()) {
      setError('Digite um nome para buscar');
      setCharacters([]);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const url = `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(
        query,
      )}`;
      const res = await fetch(url);
      if (!res.ok) {
        if (res.status === 404) {
          setCharacters([]);
          setError('Nenhum personagem encontrado');
        } else {
          setError('Erro ao buscar. Tente novamente');
        }
        setLoading(false);
        return;
      }

      const json = await res.json();
      setCharacters(json.results || []);
    } catch (e) {
      setError('Erro de rede');
      setCharacters([]);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Character }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.avatar} />
      <View style={styles.cardBody}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.sub}>{item.species} • {item.status}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Rick & Morty - Busca de Personagem</Text>

      <View style={styles.searchRow}>
        <TextInput
          placeholder="Digite o nome do personagem"
          value={query}
          onChangeText={setQuery}
          style={styles.input}
          returnKeyType="search"
          onSubmitEditing={search}
        />
        <TouchableOpacity style={styles.button} onPress={search}>
          <Text style={styles.buttonText}>Buscar</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#000" />}
      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={characters}
        keyExtractor={(item: Character) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 32 }}
        style={{ width: '100%' }}
        ListEmptyComponent={() => (
          <View style={{ padding: 20 }}>
            <Text style={{ color: '#666' }}>
              {loading ? '' : 'Nenhum personagem a mostrar. Busque por um nome acima.'}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  searchRow: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    backgroundColor: '#fafafa',
  },
  button: {
    marginLeft: 8,
    backgroundColor: '#2b7cff',
    height: 44,
    borderRadius: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  error: {
    color: 'red',
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
    width: '100%'
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  cardBody: {
    marginLeft: 12,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
  },
  sub: {
    fontSize: 13,
    color: '#555',
    marginTop: 4,
  },
});
