import { View, Text,Image,ScrollView,StatusBar,ActivityIndicator } from 'react-native'
import { useRoute } from '@react-navigation/native';
import YoutubeIframe from 'react-native-youtube-iframe';
import {useState} from 'react';
import { Icon } from '@rneui/themed';

const Detail = () => {
    const route = useRoute()
    const { content } = route.params
    const [loading, setLoading] = useState(true)
    
  return (
    <ScrollView className="flex-1 bg-zinc-950">
        <StatusBar barStyle="dark-content" translucent={true} backgroundColor="transparent" />
        <View>
            <Image source={{ uri: content.imagen_url }} className="w-full rounded-lg mb-4" style={{height: 550}}/>
        </View>
        <View>
            <Text className="text-white text-2xl font-bold ml-4">Descripcion</Text>
            <Text className="text-white text-sm ml-5">{content.description}</Text>
            <Text className="text-white text-sm ml-5">Rating: {content.rate}</Text>
        </View>
    </ScrollView>
  )
}

export default Detail;