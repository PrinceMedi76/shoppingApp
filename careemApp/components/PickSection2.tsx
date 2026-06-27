import { ImageSourcePropType, TouchableOpacity, Text, View,Image } from 'react-native'

type PickSelction2Props = {
    imageSource: ImageSourcePropType,
    label1: string,
    label2: string,
    onPress: (label1:string) => void
}
export default function PickSection2({imageSource,label1,label2,onPress}:PickSelction2Props) {
  return (
    <View>
            <TouchableOpacity onPress={()=>onPress(label1)}>
              <View style={{flexDirection:"row",justifyContent:"space-between", width:160,borderWidth:1,borderRadius:7,borderColor:"lightgray",padding:6,marginLeft:20,marginRight:0,marginTop:10}}>
                <View>
                  <Text style={{fontSize:11,color:"gray"}}>{label1}</Text>
                  <Text style={{fontSize:12,fontWeight:"bold"}}>{label2}</Text>
                </View>
                <View>
                  <Image source={imageSource} resizeMode="cover" style={{width:35,height:35,marginLeft:20}}/>
                </View>
              </View>
            </TouchableOpacity>
    </View>
  )
}