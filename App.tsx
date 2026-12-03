import { StyleSheet, Text, View, } from 'react-native'
import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'


const App = () => {



  return (

    <GestureHandlerRootView style={{ flex: 1,}}>
    <SafeAreaProvider>

    </SafeAreaProvider>
    </GestureHandlerRootView>

  )
}

export default App

const styles = StyleSheet.create({
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color:'black',
  }
})