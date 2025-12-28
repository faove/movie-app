import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native'
import movies from '../data/peliculas.json'
import { useNavigation } from '@react-navigation/native'

const MoviesList = () => {
  const navigation = useNavigation()
  return (
    <View>
        <Text className="text-white text-2xl ml-2 font-bold ml-4 mt-4">Peliculas Populares</Text>
        <FlatList
            data={movies}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <TouchableOpacity className="mr-4" onPress={() => navigation.navigate('Detail', { content: item })}>
                <Image source={{ uri: item.imagen_url }} className="w-32 h-60 rounded-lg" />
                <Text>{item.titulo}</Text>
                </TouchableOpacity>
            )}
        />
    </View>
  )
}

export default MoviesList;