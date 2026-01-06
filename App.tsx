import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Post from './componentd/Post';
import postData from './post-data.json'
import { FontAwesome, FontAwesome6 } from '@expo/vector-icons';
export default function App() {
  return (
    <SafeAreaView style={{gap:10}}>
<View  style={{ marginTop: 20, flexDirection:'row', backgroundColor:"gray", marginHorizontal:20,borderRadius:8,padding :5 , alignItems: "center"}}>
  <FontAwesome6 name="house" size= {22} color="BLACK"/>
<Text style={{  fontSize: 30,gap:10}}>
    Instagram
  </Text>
  
  <View style={{gap:10,alignItems:"center",marginHorizontal :150}}>

    <FontAwesome6 name="bars" size={22} color="BLACK"/>
  </View>



</View>
 <FlatList

    data={postData}
    keyExtractor={(item) => item.id.toString()  }
    renderItem={({item}) => (
    <Post
      username={item.username}
      caption={item.caption}
      image={item.image}
      profile={item.profile}
    
    />)}
    contentContainerStyle={{gap:20}}
 />

    </SafeAreaView>
  );
}




