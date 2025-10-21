/// <reference types="nativewind/types" />
import * as React from 'react'
import { View, Text, Image } from 'react-native'

interface ContactInfo {
  icon: string
  label: string
  value: string
}
interface Props {
  avatar: string
  name: string
  title: string
  bio: string
  contacts: ContactInfo[]
}

export default function ProfileSection({ avatar, name, title, bio, contacts }: Props) {
  return (
    <View>
      {/* Avatar centrado */}
      <View className="items-center -mt-16">
        <Image
          source={{ uri: avatar }}
          className="w-32 h-32 rounded-full border-4 border-white"
        />
      </View>

      {/* Nombre y título */}
      <View className="items-center mt-4 px-5">
        <Text className="text-3xl font-bold text-gray-900">{name}</Text>
        <Text className="text-lg text-gray-600 mt-1">{title}</Text>
      </View>

      {/* Contactos */}
      <View className="mx-5 mt-6 bg-white rounded-xl p-5 border border-gray-200">
        {contacts.map((c, i) => {
          // construimos la clase en una variable para evitar ambigüedades de tipos
          const contactRowClass = `flex-row items-center ${i < contacts.length - 1 ? 'mb-4' : ''}`

          return (
            <View key={i} className={contactRowClass}>
              <Text className="text-2xl mr-3">{c.icon}</Text>
              <View className="flex-1">
                <Text className="text-sm text-gray-500">{c.label}</Text>
                <Text className="text-base text-gray-900 font-medium">{c.value}</Text>
              </View>
            </View>
          )
        })}
      </View>

      {/* Sobre mí */}
      <View className="mx-5 mt-6 bg-white rounded-xl p-5 border border-gray-200">
        <Text className="text-xl font-bold text-gray-900 mb-3">Sobre Mí</Text>
        <Text className="text-base text-gray-600 leading-6">{bio}</Text>
      </View>
    </View>
  )
}
