/// <reference types="nativewind/types" />
import * as React from 'react'
import { SafeAreaView, ScrollView, View, Text } from 'react-native'
import { SkillCard } from './components/SkillCard'
import { ProjectCard } from './components/ProjectCard'
import ProfileSection from './components/ProfileSection'



/* ---------- Interfaces ---------- */
interface ContactInfo {
  icon: string
  label: string
  value: string
}
interface Skill {
  id: string
  emoji: string
  name: string
}
interface Project {
  id: string
  emoji: string
  title: string
  description: string
  tags: string[]
}

/* ---------- Datos personales ---------- */
const personalInfo = {
  name: 'Danna Guiselle Perez Gomez',
  title: 'Desarrollador React Native',
  avatar: 'https://i.pravatar.cc/300',
  bio:
    'Soy un desarrollador apasionado por crear aplicaciones móviles con UX cuidado. Me interesa la accesibilidad, performance y arquitectura limpia.',
}

const contacts: ContactInfo[] = [
  { icon: '📧', label: 'Email', value: 'tu@email.com' },
  { icon: '📍', label: 'Ubicación', value: 'Tu Ciudad, País' },
  { icon: '🔗', label: 'GitHub', value: 'github.com/tu-usuario' },
]

const skills: Skill[] = [
  { id: '1', emoji: '⚛️', name: 'React Native' },
  { id: '2', emoji: '📘', name: 'TypeScript' },
  { id: '3', emoji: '🎨', name: 'TailwindCSS' },
  { id: '4', emoji: '📱', name: 'Expo' },
  { id: '5', emoji: '🔥', name: 'JavaScript' },
  { id: '6', emoji: '🎯', name: 'Git & GitHub' },
]

const projects: Project[] = [
  {
    id: '1',
    emoji: '👤',
    title: 'App de Perfil Personal',
    description: 'Aplicación para mostrar información personal con diseño moderno.',
    tags: ['React Native', 'TypeScript'],
  },
  {
    id: '2',
    emoji: '📋',
    title: 'Lista de Contactos',
    description: 'App para gestionar contactos con búsqueda en tiempo real.',
    tags: ['React Native', 'FlatList'],
  },
  {
    id: '3',
    emoji: '🎯',
    title: 'TODO List',
    description: 'Gestor de tareas con funcionalidad CRUD completa.',
    tags: ['React Native', 'useState'],
  },
]

/* ---------- App component ---------- */
export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
    <ScrollView showsVerticalScrollIndicator={false} contentInsetAdjustmentBehavior="automatic">
    {/* Header con gradient*/}
    <View className="bg-gradient-to-r from-blue-600 to-purple-600 h-44 items-center justify-end pb-8">
      <Text className="text-white text-3xl font-bold">MI APP PERSONAL</Text>
</View>

        {/* Sección Perfil (avatar, nombre, contactos, bio) */}
    <ProfileSection
        avatar={personalInfo.avatar}
        name={personalInfo.name}
        title={personalInfo.title}
        bio={personalInfo.bio}
        contacts={contacts}
/>

        {/* Separador */}
        <View className="h-px bg-gray-300 mx-5 my-6" />

        {/* Mis Habilidades */}
    <View className="mx-5">
        <Text className="text-2xl font-bold text-gray-900 mb-4">💪 Mis Habilidades Son:</Text>
        {skills.map((skill) => (
            <SkillCard key={skill.id} emoji={skill.emoji} name={skill.name} />
))}
        </View>

        {/* Separador */}
        <View className="h-px bg-gray-300 mx-5 my-6" />

        {/* Mis Proyectos */}
        <View className="mx-5 mb-10">
          <Text className="text-2xl font-bold text-gray-900 mb-4">🚀 Mis Proyectos</Text>
        {projects.map((p) => (
            <ProjectCard
            key={p.id}
            emoji={p.emoji}
            title={p.title}
            description={p.description}
            tags={p.tags}
            />
          ))}
        </View>
      </ScrollView>
</SafeAreaView>
  )
}
