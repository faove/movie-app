import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native'
import animes from '../data/animes.json'

const Animes = () => {
  return (
    <View>
    <Text className="text-white text-2xl ml-2 font-bold ml-4 mt-4">Animes del momento</Text>
    <FlatList
        data={animes}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
            <TouchableOpacity className="mr-4">
            <Image source={{ uri: item.imagen_url }} className="w-32 h-60 rounded-lg" />
            <Text>{item.titulo}</Text>
            </TouchableOpacity>
        )}
    />
</View>
  )
}

export default Animes;