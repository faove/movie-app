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
            <Text className="text-gray-300 p-6 text-sm ml-5">{content.descripcion}</Text>
        </View>
        <View className="items-center justify-center relative">
            {loading && (
                <ActivityIndicator size="large" color="white" className="absolute" />
            )}
            <YoutubeIframe
                videoId={content.video_url}
                height={210}
                width="100%"
                onReady={() => setLoading(false)}
            />
        </View>
        <View className="flex-row justify-start mt-3">
            <Icon name="star" type="ionicon" color="#dbe10b" className="ml-5"/>
            <Text className="text-gray-300 font-bold text-2xl mb-4 ml-2">{content.rate}</Text>
        </View>
    </ScrollView>
  )
}

export default Detail;