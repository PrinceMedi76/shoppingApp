import { ScrollView, Text, View, TextInput,TouchableOpacity,Image, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import {LinearGradient} from "expo-linear-gradient"
import PickSection from "@/components/PickSection";
import PickSection2 from "@/components/PickSection2";
import Toast from "react-native-toast-message";
import * as Notifications from 'expo-notifications'
import FreeDelivery from "@/components/FreeDelivery";
import {VideoView,useVideoPlayer} from 'expo-video'
import PromoMarquee from "../promoMarquee";
import { useEffect,useState } from "react";
import Carousel from "react-native-reanimated-carousel"
import index from "..";

export default function Index() {
  const showToast = async (label1:string) => {
    Toast.show({
      type:'success',
      text1:label1,
      text2:'Been Added Successfully'
    });
    await Notifications.scheduleNotificationAsync({
      content: {
        title: label1,
        body: "Been added successfully",
      },
      trigger: null,
    });
  };

  const player = useVideoPlayer(require('@/assets/videos/careem-video.mp4'),player=>{
    player.play()
    player.loop = true
    player.volume = 10
  })
  const player2 = useVideoPlayer(require('@/assets/videos/careemAbout.mp4'),player=>{
    player.play()
    player.loop = true
    player.volume = 10
  })
  const width = Dimensions.get("window").width
  const images = [
    require('@/assets/images/p1.webp'),
    require('@/assets/images/p2.webp'),
    require('@/assets/images/p3.webp'),
    require('@/assets/images/p4.webp'),
    require('@/assets/images/p5.webp'),
    require('@/assets/images/p6.webp'),
    require('@/assets/images/p7.webp'),
    require('@/assets/images/p8.webp'),
    require('@/assets/images/p9.webp'),
    require('@/assets/images/p10.webp'),
    require('@/assets/images/p11.webp'),
    require('@/assets/images/p12.webp'),
    require('@/assets/images/p13.webp'),
    require('@/assets/images/p14.webp'),
    require('@/assets/images/p15.webp'),
    require('@/assets/images/p16.webp'), 
  ]
  const [currentImage,setCurrentImage] = useState(0)
  useEffect(()=>{
    const interval = setInterval(()=>{
      const randomIndex = Math.floor(Math.random()*images.length)
      setCurrentImage(images[randomIndex])
    },1000)
    return ()=> clearInterval(interval)
  },[])
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{marginBottom:10}}>
          <LinearGradient colors={['#05984c','#2f583f']} start={{x:0,y:0}} end={{x:1,y:0}} style={{padding:20,borderBottomLeftRadius:20,borderBottomRightRadius:20}}>
            <View style={{marginTop:0,position:"relative", height:40, borderRadius:10,backgroundColor:"#faf9f97e"}}>
              <Ionicons name="search" size={20} color="black" style={{position:"absolute", right:5,top:8}}/>
              <View style={{padding:10,}}><TextInput placeholder="Discover places" placeholderTextColor="black" /></View>
            </View>
          </LinearGradient>
        </View>
          <ScrollView horizontal showsVerticalScrollIndicator={false} contentContainerStyle={{paddingHorizontal:15}}>
            <View>
              <View style={{flexDirection:"row"}}>
                <PickSection imageSource={require("@/assets/images/max_car.avif")} label="Riders" />
                <PickSection imageSource={require("@/assets/images/box2.png")} label="Food" />
                <PickSection imageSource={require("@/assets/images/quick2.png")} label="Quick" />
                <PickSection imageSource={require("@/assets/images/pay2.png")} label="Pay" />
                <PickSection imageSource={require("@/assets/images/dineOut2.png")} label="DineOut" />
                <PickSection imageSource={require("@/assets/images/bike2.png")} label="E-Bike" />
                <PickSection imageSource={require("@/assets/images/ForGood2.png")} label="For Good" />
                <PickSection imageSource={require("@/assets/images/electronics2.png")} label="Electronic" />
                <PickSection imageSource={require("@/assets/images/donateNow2.png")} label="Donate" />
              </View>
              <View style={{flexDirection:"row"}}>
                <PickSection imageSource={require("@/assets/images/executive_car.avif")} label="Hala Taxi" />
                <PickSection imageSource={require("@/assets/images/shop2.png")} label="Shops" />
                <PickSection imageSource={require("@/assets/images/box2.png")} label="Box" />
                <PickSection imageSource={require("@/assets/images/carRental2.png")} label="CarRental" />
                <PickSection imageSource={require("@/assets/images/fix2.png")} label="Fix" />
                <PickSection imageSource={require("@/assets/images/home&spa2.png")} label="Home&Spa" />
                <PickSection imageSource={require("@/assets/images/GoOut2.png")} label="GoOut" />
                <PickSection imageSource={require("@/assets/images/health2.png")} label="HealthCare" />
              </View>
            </View>
          </ScrollView>
          <ScrollView horizontal showsVerticalScrollIndicator={false}>
            <View style={{flexDirection:"row"}}>
              <PickSection2 imageSource={require('@/assets/images/balance2.png')} label1="Balance" label2="$ 0.00" onPress={showToast} />
              <PickSection2 imageSource={require('@/assets/images/account2.png')} label1="Salik" label2="Add Account" onPress={showToast}/>
              <PickSection2 imageSource={require('@/assets/images/calender2.png')} label1="Add Birthdate" label2="Enjoy surprises" onPress={showToast}/>
              <PickSection2 imageSource={require('@/assets/images/gender2.png')} label1="Personalise" label2="Add gender" onPress={showToast}/>
              <PickSection2 imageSource={require('@/assets/images/food2.png')} label1="Reorder" label2="Your top picks" onPress={showToast}/>
            </View>
          </ScrollView>
          <View style={{flex:1,marginBottom:10,justifyContent:"center",alignItems:"center"}}>
            <Text style={{color:"green",fontSize:20,fontWeight:"700",marginTop:10}}>Donate ❤️ to Gaza</Text>
            <Text style={{color:"red",fontSize:10,fontWeight:"700"}}>{"\"Your coin can save a life.\""}</Text>
            <VideoView player={player} allowsFullscreen allowsPictureInPicture
            style={{width:"100%",height:250,borderRadius:30,marginBottom:5}}/>
          </View>
          <View style={{width:"90%",height:40,paddingVertical:5}}>
            <PromoMarquee/>
          </View>
          <View style={{flex:1,justifyContent:"center",alignItems:"center",margin:10,backgroundColor:"gray"}}>
            <Carousel style={{marginLeft:80,marginTop:20,marginBottom:20}} data={images} width={width} height={500}  autoPlay loop
            pagingEnabled onProgressChange={(_,absoluteProgress)=>{
              setCurrentImage(Math.floor(absoluteProgress)%images.length)
            }} renderItem={({item})=>(
              <Image source={item} resizeMode="cover" style={{width:"80%",height:500,borderRadius:12}}/>
            )}/>
            <View style={{flexDirection:"row",justifyContent:"center",alignItems:"center",margin:10}}>
              {images.map((_,index) =>(
                <View key={index} style={{borderRadius:4,width:8,height:8,marginHorizontal:4,
                  backgroundColor: currentImage=== index?'#FF6B00':'#D3D3D3'}}/>
              ))}
            </View>
          </View>
          <LinearGradient colors={['#d3f6d3','#FFFFFF']} locations={[0.1,0.2]} style={{marginTop:20}}>
            <View style={{width:390,height:400,marginTop:5,position:"relative",marginBottom:0}}>
              <View style={{marginBottom:5}}>
                <Text style={{marginLeft:20,marginTop:20,fontSize:26,fontWeight:"bold",marginBottom:7}}>Free Delivery</Text>
                <Text style={{marginLeft:20,marginBottom:7}}>On your order</Text>
                <Image source={require('@/assets/images/burgerMe2.png')} style={{width:100,height:100,position:"absolute",top:-6,right:100}}/>
                <Image source={require('@/assets/images/sFish2.png')} style={{width:140,height:100,position:"absolute",top:40,right:-10}}/>
              </View>
              <ScrollView horizontal showsVerticalScrollIndicator={false}>
                <View style={{marginTop:20,flexDirection:"row"}}>
                  <FreeDelivery imageSource={require('@/assets/images/starbuck.jpg')}
                  label1="15% off" label2="Just for you" label3="$15 off" label4="Members Only" label5="Starbucks - jumeirah Park Clue..." label6="⭐ 4.8 (999+) . 20 - 30 mins" label6b="(4.7km)" label7="American, Coffee"/>
                  <FreeDelivery imageSource={require('@/assets/images/coffee.jpg')}
                  label1="" label2="" label3="$15 off" label4="Members Only" label5="Costa Coffee" label6="⭐ 4.7 (7000+) . 15 - 25 mins" label6b="(1.3km)" label7="Cafe, Desserts"/>
                  <FreeDelivery imageSource={require('@/assets/images/bakery.jpg')}
                  label1="30% off" label2="No max limit" label3="30% off" label4="Members Only" label5="Al Mukhtar Bakery" label6="⭐ 4.7 (999+) . 35 - 45 mins" label6b="(9.8km)" label7="Lebanese, Manakish"/>
                  <FreeDelivery imageSource={require('@/assets/images/pakDabar.jpeg')}
                  label1="" label2="" label3="" label4="" label5="Pak Dabar" label6="⭐ 4.8 (25) . 35 - 45 mins" label6b="(7.4km)" label7="Indian, Biryani"/>
                  <FreeDelivery imageSource={require('@/assets/images/sarhad.jpg')}
                  label1="3% off" label2="limit" label3="4% off" label4="Members Only" label5="Sarhad Restaurant" label6="⭐ 4.1 (222+) . 20 - 30 mins" label6b="(2.8km)" label7="Indian, Cruisine"/>
                  <FreeDelivery imageSource={require('@/assets/images/bakery.jpg')}
                  label1="5% off" label2="Just for your" label3="7% off" label4="Members Only" label5="Pak Star" label6="⭐ 3.7 (33+) . 35 - 45 mins" label6b="(0.8km)" label7="Pakistan, Cruisine"/>
                  <FreeDelivery imageSource={require('@/assets/images/babaJuice.jpg')}
                  label1="" label2="" label3="" label4="" label5="Baba Juice" label6="⭐ 4.1 (99+) . 15 - 35 mins" label6b="(2.5km)" label7="All, Kinds"/>
                  <FreeDelivery imageSource={require('@/assets/images/almadenah.jpg')}
                  label1="10% off" label2="Just for you" label3="15% off" label4="Members Only" label5="Al Madenah Restaurant" label6="⭐ 4.9 (999+) . 35 - 45 mins" label6b="(4.8km)" label7="Asian, Cruisine"/>
                  <FreeDelivery imageSource={require('@/assets/images/al_jabal.jpg')}
                  label1="" label2="" label3="20% off" label4="Members Only" label5="Al Jabal" label6="⭐ 2.7 (999+) . 35 - 45 mins" label6b="(2.8km)" label7="Pakistan, Charcoal Chicken"/>
                  <FreeDelivery imageSource={require('@/assets/images/adnoc.jpeg')}
                  label1="30% off" label2="No max limit" label3="" label4="" label5="Adnoc Cafe" label6="⭐ 3.7 (999+) . 10 - 25 mins" label6b="(1.8km)" label7="Emirate, Tea"/>
                </View>
              </ScrollView>
            </View>
          </LinearGradient>
          <View style={{flex:1,marginBottom:10,justifyContent:"center",alignItems:"center"}}>
            <VideoView player={player2} allowsFullscreen allowsPictureInPicture
            style={{width:"100%",height:250,borderRadius:20}}/>
          </View>
      </ScrollView>
  );
}
