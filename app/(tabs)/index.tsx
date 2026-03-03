import { Bell, BicepsFlexed, ChartSpline, CircleChevronRight, Clapperboard, Croissant, Crown, Film, LayoutIcon, Medal, Menu, Monitor, Panda, Play, Search, Smile, SmileIcon, Trophy, Tv, Volleyball } from 'lucide-react-native'
import React from 'react'   
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function index() {
  return (
    <SafeAreaView style={{padding: 10, }}>
      <ScrollView>
    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
      <Image source={require('../../assets/images/Logo_Vidio.png')} 
      style={{ width: 100, height: 50 }} />
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: '14' }}>
        <TouchableOpacity>
          <Menu />
        </TouchableOpacity>
      <Bell /> 
      <Search/>
      </View>
    </View>

    
    <ScrollView horizontal showsHorizontalScrollIndicator={false} >
   <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:10, gap:12}}>
      <TouchableOpacity style={{backgroundColor:'#d3d3d3', paddingVertical:8, paddingHorizontal:16, borderRadius:10,}}>
        <Text style={{color:'#000000', fontWeight:'bold'}}>Sleep</Text>
      </TouchableOpacity>
       <TouchableOpacity style={{backgroundColor:'#d3d3d3', paddingVertical:8, paddingHorizontal:16, borderRadius:10,}}>
        <Text style={{color:'#000000', fontWeight:'bold'}}>Feel Good</Text>
      </TouchableOpacity>
       <TouchableOpacity style={{backgroundColor:'#d3d3d3', paddingVertical:8, paddingHorizontal:16, borderRadius:10,}}>
        <Text style={{color:'#000000', fontWeight:'bold'}}>Energize</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{backgroundColor:'#d3d3d3', paddingVertical:8, paddingHorizontal:16, borderRadius:10,}}>
        <Text style={{color:'#000000', fontWeight:'bold'}}>Relax
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={{backgroundColor:'#d3d3d3', paddingVertical:8, paddingHorizontal:16, borderRadius:10,}}>
        <Text style={{color:'#000000', fontWeight:'bold'}}>Energize</Text>
      </TouchableOpacity>
      </View>
      </ScrollView>


    <ScrollView horizontal showsHorizontalScrollIndicator={false} >
    
      <View style={{ flexDirection: 'row', gap: 15, marginVertical: 24 }}>
    <Image source={require('../../assets/images/superman.png')} style={{ width: 360, height: 220, borderRadius: 12 }} />
    <Image source={require('../../assets/images/Komang.jpg')} style={{ width: 360, height: 220, borderRadius: 12 }} />
    <Image source={require('../../assets/images/brave.jpg')} style={{ width: 360, height: 220, borderRadius: 12 }} />
    </View>
    </ScrollView>


   {/* category */}
      <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:10, gap:12}}>
        <View style={{alignItems:'center'}}>
          <View style={{backgroundColor:'#d3d3d3', padding:17, borderRadius:100,}}>
            <Crown size={25} color={'#000000'}/>
          </View>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, textAlign:'center'}}>Premier</Text>
        </View>

        <View style={{alignItems:'center'}}>
          <View style={{backgroundColor:'#d3d3d3', padding:17, borderRadius:100,}}>
            <Volleyball size={25} color={'#000000'}/>
          </View>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, textAlign:'center'}}>Sport</Text>
        </View>

        <View style={{alignItems:'center'}}>
          <View style={{backgroundColor:'#d3d3d3', padding:17, borderRadius:100,}}>
            <Play size={25} color={'#000000'}/>
          </View>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, textAlign:'center'}}>Music</Text>
        </View>

        <View style={{alignItems:'center'}}>
          <View style={{backgroundColor:'#d3d3d3', padding:17, borderRadius:100,}}>
            <Tv size={25} color={'#000000'}/>
          </View>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, textAlign:'center'}}>Movie</Text>
        </View>

        <View style={{alignItems:'center'}}>
          <View style={{backgroundColor:'#d3d3d3', padding:17, borderRadius:100,}}>
            <Clapperboard size={25} color={'#000000'}/>
          </View>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, textAlign:'center'}}>XII</Text>
        </View>        
      </View>

      <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:10, gap:12}}>
        <View style={{alignItems:'center'}}>
          <View style={{backgroundColor:'#d3d3d3', padding:17, borderRadius:100,}}>
            <Panda size={25} color={'#000000'}/>
          </View>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, textAlign:'center'}}>Kids</Text>
        </View>

        <View style={{alignItems:'center'}}>
          <View style={{backgroundColor:'#d3d3d3', padding:17, borderRadius:100,}}>
            <Medal size={25} color={'#000000'}/>
          </View>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, textAlign:'center'}}>EPL</Text>
        </View>

        <View style={{alignItems:'center'}}>
          <View style={{backgroundColor:'#d3d3d3', padding:17, borderRadius:100,}}>
            <BicepsFlexed size={25} color={'#000000'}/>
          </View>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, textAlign:'center'}}>GYM</Text>
        </View>

        <View style={{alignItems:'center'}}>
          <View style={{backgroundColor:'#d3d3d3', padding:17, borderRadius:100,}}>
            <Croissant size={25} color={'#000000'}/>
          </View>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, textAlign:'center'}}>Foodies</Text>
        </View>

        <View style={{alignItems:'center'}}>
          <View style={{backgroundColor:'#d3d3d3', padding:17, borderRadius:100,}}>
            <LayoutIcon size={25} color={'#000000'}/>
          </View>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, textAlign:'center'}}>Others</Text>
        </View>        
      </View>

       {/* pertandinganhari ini */}
        <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:32}}>
          <Text style={{color:'#000000', fontWeight:'bold', fontSize:25}}>Pertandingan hari ini</Text>
          <CircleChevronRight size={25} color={'#000000'}/>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginTop:24, gap:20}}>
          <View style={{flexDirection:'row', gap:20}}>

          <View>
          <Image source={require('../../assets/images/poster getage.jpg')} style={{width:210, height:120, borderRadius:20}}/>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, }}>Getave VS Valencia - Laliga</Text>
          <Text style={{color:'#000000', fontWeight:'light' , marginTop:8, }}>Bein 1</Text>
          </View>

          <View>
          <Image source={require('../../assets/images/mu vs man city.webp')} style={{width:210, height:120, borderRadius:20}}/>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, }}>MU VS Man City - EPL</Text>
          <Text style={{color:'#000000', fontWeight:'light' , marginTop:8, }}>Sportstation</Text>
          </View>

          <View>
          <Image source={require('../../assets/images/mu vs arsenal.webp')} style={{width:210, height:120, borderRadius:20}}/>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, }}>Mu VS Arsenal</Text>
          <Text style={{color:'#000000', fontWeight:'light' , marginTop:8, }}>Bein 1</Text>
          </View>

          <View>
          <Image source={require('../../assets/images/poster getage.jpg')} style={{width:210, height:120, borderRadius:20}}/>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, }}>Getave VS Valencia - Laliga</Text>
          <Text style={{color:'#000000', fontWeight:'light' , marginTop:8, }}>Bein 1</Text>
          </View>
          </View>
        </ScrollView>

        {/* popular video */}
        <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:32}}>
          <Text style={{color:'#000000', fontWeight:'bold', fontSize:25}}>Popular on Vidio</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginTop:24, gap:20}}>
          <View style={{flexDirection:'row', gap:20}}>
          <Image source={require('../../assets/images/Poster_Disney_Wish_Indonesia.jpeg.jpeg')} style={{width:200, height:300, borderRadius:20}}/>
          <Image source={require('../../assets/images/poster zootopia.webp')} style={{width:200, height:300, borderRadius:20}}/>
          <Image source={require('../../assets/images/luca-pixar-poster.jpg')} style={{width:200, height:300, borderRadius:20}}/>
          </View>
        </ScrollView>

        {/* paling di sukai */}
       <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:32}}>
          <Text style={{color:'#000000', fontWeight:'bold', fontSize:25}}>Favorit Selamanya! </Text>
          <CircleChevronRight size={25} color={'#000000'}/>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginTop:24, gap:20}}>
          <View style={{flexDirection:'row', gap:20}}>

          <View>
          <Image source={require('../../assets/images/clasic dangdut.jpg')} style={{width:180, height:150, borderRadius:20}}/>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, }}>Clasic Dangdut</Text>
          <Text style={{color:'#000000', fontWeight:'light' , marginTop:8, }}>Elyv Sukaesih, Rita</Text>
          </View>

          <View>
          <Image source={require('../../assets/images/pop inodenia 90s.jpg')} style={{width:180, height:150, borderRadius:20}}/>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, }}>Pop Indonesia '90s</Text>
          <Text style={{color:'#000000', fontWeight:'light' , marginTop:8, }}>Ebiet G Ade, Franky</Text>
          </View>

          <View>
          <Image source={require('../../assets/images/rangge.jpg')} style={{width:180, height:150, borderRadius:20}}/>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, }}>reggae</Text>
          <Text style={{color:'#000000', fontWeight:'light' , marginTop:8, }}>Momon, Dhyo Haw</Text>
          </View>

          <View>
          <Image source={require('../../assets/images/rock.jpg')} style={{width:180, height:150, borderRadius:20}}/>
          <Text style={{color:'#000000', fontWeight:'bold', marginTop:8, }}>Rock</Text>
          <Text style={{color:'#000000', fontWeight:'light' , marginTop:8, }}>Linkin Park</Text>
          </View>
          </View>
        </ScrollView>

       {/* Upcoming */}
        <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:32}}>
          <Text style={{color:'#000000', fontWeight:'bold', fontSize:25}}>Upcomming On Vidio</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginTop:24, gap:20}}>
          <View style={{flexDirection:'row', gap:20}}>
          <Image source={require('../../assets/images/mencuri raden saleh.webp')} style={{width:210, height:120, borderRadius:20}}/>
          <Image source={require('../../assets/images/malefincet.webp')} style={{width:210, height:120, borderRadius:20}}/>
           <Image source={require('../../assets/images/malam pencabut nyawa.jpg')} style={{width:210, height:120, borderRadius:20}}/>
           <Image source={require('../../assets/images/budi pekerti.jpg')} style={{width:210, height:120, borderRadius:20}}/>
          </View>
        </ScrollView>

  

        {/* comment */}
         <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:32}}>
          <Text style={{color:'#000000', fontWeight:'bold', fontSize:25}}>Most Commented Vidio</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
    <View style={{ flexDirection: 'row', gap: 20 }}>

      {/* COMMENT CARD */}
      <View
        style={{
          width: 300,
          backgroundColor: '#EDEDED',
          borderRadius: 16,
          padding: 14,
        }}
      >
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image
              source={require('../../assets/images/luca-pixar-poster.jpg')}
              style={{ width: 50, height: 50, borderRadius: 10, marginRight: 10 }}
            />

          <View>
            <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#000' }}>
              Luca
            </Text>
            <Text style={{ fontSize: 13, color: '#666' }}>
             Pixar
            </Text>
          </View>

          <TouchableOpacity style={{ marginLeft: 'auto' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>⋮</Text>
          </TouchableOpacity>
        </View>

        {/* Comment */}
        <View
          style={{
            backgroundColor: '#F7F7F7',
            borderRadius: 12,
            padding: 12,
            marginTop: 12,
          }}
        >
          <Text style={{ fontSize: 12, color: '#777', marginBottom: 8 }}>
            Comments 19.7k
          </Text>

          <View style={{ flexDirection: 'row' }}>
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: '#6C63FF',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 8,
              }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 13 }}>
                ZK
              </Text>
            </View>

            <Text style={{ flex: 1, fontSize: 14, color: '#000' }}>
              Petualangan yang menyenangkan dan penuh warna dari Pixar!
            </Text>
          </View>
        </View>
      </View>

      {/* DUPLICATE CARD (manual) */}
      <View
        style={{
          width: 300,
          backgroundColor: '#EDEDED',
          borderRadius: 16,
          padding: 14,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image
            source={require('../../assets/images/Poster_Disney_Wish_Indonesia.jpeg.jpeg')}
            style={{ width: 50, height: 50, borderRadius: 10, marginRight: 10 }}
          />

          <View>
            <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#000' }}>
              Wish
            </Text>
            <Text style={{ fontSize: 13, color: '#666' }}>
              Disney
            </Text>
          </View>

          <TouchableOpacity style={{ marginLeft: 'auto' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>⋮</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            backgroundColor: '#F7F7F7',
            borderRadius: 12,
            padding: 12,
            marginTop: 12,
          }}
        >
          <Text style={{ fontSize: 12, color: '#777', marginBottom: 8 }}>
            Comments 18k
          </Text>

          <View style={{ flexDirection: 'row' }}>
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: '#FF6B6B',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 8,
              }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 13 }}>
                FN
              </Text>
            </View>

            <Text style={{ flex: 1, fontSize: 14, color: '#000' }}>
              Ada pesan mendalam tentang harapan dan keberanian di dalamnya.
            </Text>
          </View>
        </View>
      </View>

    </View>
  </ScrollView>


       n 
        {/* explore category */}
        <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:32}}>
          <Text style={{color:'#000000', fontWeight:'bold', fontSize:25}}>Explore Category</Text>
        </View>
        <ScrollView 
  horizontal={true} 
  showsHorizontalScrollIndicator={false} style={{marginTop:24, gap:20, marginBottom:30}}>
  {/* Kartu 1: New Releases */}
  <View style={{
    width: 140,
    height: 140,
    backgroundColor: '#E5E5E5',
    borderRadius: 20,
    padding: 15,
    marginRight: 12,
    justifyContent: 'space-between'
  }}>
    <Clapperboard size={30} />
    <Text style={{ fontSize: 16, fontWeight: '600', color: '#444' }}>New{"\n"}releases</Text>
  </View>

  {/* Kartu 2: Charts */}
  <View style={{
    width: 140,
    height: 140,
    backgroundColor: '#E5E5E5',
    borderRadius: 20,
    padding: 15,
    marginRight: 12,
    justifyContent: 'space-between'
  }}>
    <ChartSpline size={30} />
    <Text style={{ fontSize: 16, fontWeight: '600', color: '#444' }}>Charts</Text>
  </View>

  {/* Kartu 3: Moods & Genres */}
  <View style={{
    width: 140,
    height: 140,
    backgroundColor: '#E5E5E5',
    borderRadius: 20,
    padding: 15,
    marginRight: 12,
    justifyContent: 'space-between'
  }}>
    <SmileIcon size={30} />
    <Text style={{ fontSize: 16, fontWeight: '600', color: '#444' }}>Moods &{"\n"}genres</Text>
  </View>
        </ScrollView>
    </ScrollView>

    </SafeAreaView>
  )
}