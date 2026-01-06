import { View,Text, Image ,TouchableOpacity}  from "react-native"
import { FontAwesome6 } from "@expo/vector-icons" 
import { useState } from "react"

type PoatProps ={
    username :string,
    caption :string,
    image? : string
    profile? : string
}
export  default function Post({username, caption, image,profile} : PoatProps) {

    const [like, setLike] =useState(0)
    const [comment, setComment] =useState(0)
    const [paperplane, setpaperplane] =useState(0)
  return (

    <View style={{ backgroundColor: "skyblue", padding: 15, borderRadius: 8, marginHorizontal: 20 }}>
      <View style={{flexDirection:"row",alignItems:"center",gap:10}}>    
        <Text>
     {
      profile && <Image source={{uri: profile}} style= {{ width:50,height:50, borderRadius:50,marginTop:20,borderWidth:2}}/>
     }
      </Text>   
     <Text style={{ fontSize: 18, fontWeight: "600",}}>
        {username}
      </Text>
    </View>
     

      <Text>
     {caption}
      </Text>
      {
        image && <Image source={{uri: image}} style={{width:"100%",height:200}}/>
      }
      <View style={{flexDirection:'row', gap:10,marginTop:10}}>
           <TouchableOpacity onPress={() =>setLike (like+1)}>
        <FontAwesome6 name="heart" size={20}/>
      </TouchableOpacity>
      <Text>{like}</Text>
      <TouchableOpacity onPress={() => setComment (comment+1)}>
        <FontAwesome6 name="comment" size={20}/>
      </TouchableOpacity>
      <Text>{comment}</Text>

      <TouchableOpacity onPress={() => setpaperplane (paperplane+1)}>
        <FontAwesome6 name="paper-plane" size={20}/>
      </TouchableOpacity>
      <Text>{paperplane}</Text>


      </View>
   
      
    </View>
  )
}