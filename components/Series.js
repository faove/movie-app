import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native'
import series from '../data/series.json'

const Series = () => {
    return (
        <View>
        <Text className="text-white text-2xl ml-2 font-bold ml-4 mt-4">Series del momento</Text>
        <FlatList
            data={series}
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
  
  export default Series;