import { View, Text, ScrollView, FlatList, StatusBar } from 'react-native'
import MoviesList from '../components/MoviesList'
import Animes from '../components/Animes'
import Series from '../components/Series'

export default function Home() {
  return (
    <ScrollView className="flex-1 bg-zinc-500" nestedScrollEnabled={true}>
      <StatusBar barStyle="light-content" />
      <Text className="text-white text-2xl font-bold ml-5">AppMoviel</Text>
      <View>
        <MoviesList />
        <Animes />
        <Series />
      </View>
    </ScrollView>
  )
}