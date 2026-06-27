import { Text,View,Image,ImageSourcePropType } from "react-native"

type FreeDeliveryProps = {
    imageSource: ImageSourcePropType,
    label1?: string,
    label2?: string,
    label3?: string,
    label4?: string,
    label5: string,
    label6: string,
    label6b: string,
    label7: string,
}
export default function FreeDelivery({imageSource,label1,label2,label3,label4,label5,label6,label6b,label7}:FreeDeliveryProps) {
    const secondLabelLeft = (label1 || label2) ? 100 : 15;
  return (
    <View style={{marginTop:30}}>
                <View style={{position:"relative"}}>
                  <Image source={imageSource} style={{width:270,height:150,borderRadius:10,marginLeft:10}}/>
                  {(label1 || label2)&& (
                    <View style={{position:"absolute",bottom:10,left:15,borderWidth:1,borderRadius:9,borderColor:"red",padding:5,width:80,marginLeft:5,backgroundColor:"white"}}>
                    {label1 && <Text style={{color:"red",fontWeight:"bold",fontSize:10}}>{label1}</Text>}
                    {label2 && <Text style={{color:"red",fontWeight:"bold",fontSize:10}}>{label2}</Text>}
                  </View>
                  )}
                  {(label3 || label4) && (
                    <View style={{position:"absolute",bottom:10,left:secondLabelLeft,borderWidth:1,borderRadius:9,borderColor:"green",padding:5,width:90,marginLeft:5,backgroundColor:"white"}}>
                    {label3 && <Text style={{color:"green",fontWeight:"bold",fontSize:10}}>{label3}</Text>}
                    {label4 && <Text style={{color:"green",fontWeight:"bold",fontSize:10}}>{label4}</Text>}
                  </View>
                  )}
                </View>
                <View style={{marginLeft:10,marginTop:10,gap:3}}>
                  <Text style={{color:"blank",fontWeight:"bold",fontSize:16}}>{label5}</Text>
                  <Text style={{color:"green",fontWeight:"bold",fontSize:11}}>{label6}<Text>{label6b}</Text></Text>
                  <Text style={{color:"gray",fontWeight:"bold",fontSize:11}}>{label7}</Text>
                </View>
              </View>
  )
}
