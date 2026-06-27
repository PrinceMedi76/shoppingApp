import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, ImageSourcePropType } from 'react-native'

type PickSectionProps = {
  imageSource: ImageSourcePropType,
  label: string,
}
export default function PickSection({ imageSource, label }: PickSectionProps) {
  return (
    <View style={{ padding: 5, flexDirection: "row"}}>
        <View style={{ backgroundColor: "#e4e3e3", padding: 10, width: 100, alignItems: "center", borderRadius: 8 }}>
          <TouchableOpacity>
            <Image source={imageSource} style={{ width: 70, height: 50 }} resizeMode="cover" />
            <Text style={{ paddingLeft: 15,fontWeight:"500",fontSize:11,marginTop:6 }}>{label}</Text>
          </TouchableOpacity>
        </View>
      </View>
  )
}

